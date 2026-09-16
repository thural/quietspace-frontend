import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";

export class PostRepository {
  #keys = {
    feed: ["posts"],
    byUser: (userId) => ["posts", userId],
    byId: (postId) => ["posts", postId],
    saved: ["posts", "saved"],
    replied: ["posts", "replied"],
  };

  #persistence = PersistenceService;
  #connectivity = ConnectivityService;
  #outbox = new OfflineQueue('feed', { persistence: this.#persistence, connectivity: this.#connectivity });

  constructor() {
    this.#connectivity.onChange((isOnline) => {
      if (isOnline) this.flushOutbox();
    });
  }

  // --- Cache/Query Methods (Pattern B) ---

  getCachedFeed() {
    return getQueryData(this.#keys.feed);
  }

  setFeed(data) {
    setQueryData(this.#keys.feed, data);
  }

  getCachedUserPosts(userId) {
    return getQueryData(this.#keys.byUser(userId));
  }

  setUserPosts(userId, data) {
    setQueryData(this.#keys.byUser(userId), data);
  }

  getCachedPostById(postId) {
    return getQueryData(this.#keys.byId(postId));
  }

  setPostById(postId, data) {
    setQueryData(this.#keys.byId(postId), data);
  }

  getCachedSavedPosts() {
    return getQueryData(this.#keys.saved);
  }

  setSavedPosts(data) {
    setQueryData(this.#keys.saved, data);
  }

  getCachedRepliedPosts() {
    return getQueryData(this.#keys.replied);
  }

  setRepliedPosts(data) {
    setQueryData(this.#keys.replied, data);
  }

  insertPost(post, queryKeys) {
    const key = queryKeys ?? this.#keys.feed;
    const data = getQueryData(key);

    if (data !== undefined) {
      const lastPageNumber = data.pages[0]?.page?.number;
      const predicate = (page) => DataUtils.isPageMatchesByNumber(page, lastPageNumber);
      setQueryData(key, DataUtils.pushToPageContent(data, post, predicate));
    } else {
      setQueryData(key, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [post]));
    }
  }

  updatePost(post, queryKeys) {
    const key = queryKeys ?? this.#keys.feed;
    const data = getQueryData(key);
    if (data) {
      setQueryData(
        key,
        DataUtils.transformInfinitePages(
          data,
          post.id,
          DataUtils.isPageIncludesEntity,
          DataUtils.updateEntityContent,
          post
        )
      );
    }
  }

  removePost(postId, queryKeys) {
    const key = queryKeys ?? this.#keys.feed;
    const data = getQueryData(key);
    if (data) {
      setQueryData(
        key,
        DataUtils.transformInfinitePages(
          data,
          postId,
          DataUtils.isPageIncludesEntity,
          DataUtils.filterPageContentById
        )
      );
    }
  }

  // --- Helpers for tempId reconciliation ---

  /**
   * Replace an optimistic temp entry with the confirmed server entity.
   * Preserves pagination order by swapping in-place, avoiding full re-render.
   */
  _replaceOptimisticPost(tempId, serverPost) {
    const keysToCheck = [this.#keys.feed, this.#keys.saved, this.#keys.replied];
    for (const key of keysToCheck) {
      const data = getQueryData(key);
      if (!data) continue;
      const hasTemp = DataUtils.isPageIncludesEntity ? (() => {
        try { return JSON.stringify(data).includes(tempId); } catch { return false; }
      })() : true;
      if (!hasTemp) continue;
      // Remove tempId entry then insert server entity at same position via update
      this.removePost(tempId, key);
      this.insertPost({ ...serverPost, isOptimistic: false }, key);
    }
    // Also check per-user feeds lazily – if userId known, clean up there too
    if (serverPost.authorId || serverPost.userId) {
      const uid = serverPost.authorId || serverPost.userId;
      const userKey = this.#keys.byUser(uid);
      const udata = getQueryData(userKey);
      if (udata) {
        this.removePost(tempId, userKey);
        this.insertPost({ ...serverPost, isOptimistic: false }, userKey);
      }
    }
  }

  // --- Offline Mutation Methods (Pattern B Outbox) ---

  /**
   * Create a post - auto-queues if offline, rolls back on 4xx
   * @param {Object} post - Post data with tempId
   * @returns {Promise<{success: boolean, data?: any, error?: any}>}
   */
  async createPost(post) {
    const tempId = post.tempId || `temp-${Date.now()}`;

    const mutation = {
      type: 'feed:createPost',
      payload: { ...post, tempId },
      idempotentKey: `feed:createPost:${tempId}`,
      clientTimestamp: post.clientTimestamp || Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!this.#connectivity.isOnline()) {
      await this.#outbox.enqueue(mutation);
      const optimisticPost = { ...post, id: tempId, status: 'pending', isOptimistic: true };
      this.insertPost(optimisticPost);
      return { success: true, data: { ...post, id: tempId, status: 'pending' } };
    }

    // Snapshot for rollback
    const previousFeed = getQueryData(this.#keys.feed);
    const optimisticPost = { ...post, id: tempId, status: 'pending', isOptimistic: true };
    this.insertPost(optimisticPost);

    try {
      const { NetworkService } = await import('@/modules/network');
      const response = await NetworkService.post('/posts', post);
      const serverPost = response.data;
      if (!serverPost || !serverPost.id) {
        throw new Error('Server response missing post id');
      }
      // Reconcile tempId -> real id in place, preserving order
      this._replaceOptimisticPost(tempId, serverPost);
      return { success: true, data: serverPost };
    } catch (err) {
      // Rollback optimistic on 4xx
      if (err?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        if (previousFeed !== undefined) setQueryData(this.#keys.feed, previousFeed);
        else this.removePost(tempId);
        return { success: false, error: err, code: err.status || 'CLIENT_ERROR' };
      }
      if (err?.isServerError?.() || err?.isNetworkError?.() || !err.status) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code: 'NETWORK_ERROR' };
      }
      // Ensure rollback on unknown error as well
      if (previousFeed !== undefined) setQueryData(this.#keys.feed, previousFeed);
      return { success: false, error: err, code: 'UNKNOWN_ERROR' };
    }
  }

  /**
   * Delete a post - auto-queues if offline, rolls back on 4xx
   */
  async deletePost(postId) {
    const mutation = {
      type: 'feed:deletePost',
      payload: { postId },
      idempotentKey: `feed:deletePost:${postId}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!this.#connectivity.isOnline()) {
      await this.#outbox.enqueue(mutation);
      const previous = getQueryData(this.#keys.feed);
      this.removePost(postId);
      // For offline, keep mutation pending; flush will emit event
      return { success: true, data: { status: 'pending', previous } };
    }

    const previousFeed = getQueryData(this.#keys.feed);
    this.removePost(postId);
    // Emit cross-repo invalidation event optimistically via EventBus
    try {
      const { emitTyped } = await import('@/core/events/DomainEvents.js');
      const { EVENT } = await import('@/core/events/DomainEvents.js');
      emitTyped(EVENT.feed.POST_DELETED, { postId });
    } catch { /* ignore emit errors */ }

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete(`/posts/${postId}`);
      return { success: true, data: null };
    } catch (err) {
      if (err?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        if (previousFeed !== undefined) setQueryData(this.#keys.feed, previousFeed);
        return { success: false, error: err, code: err.status || 'CLIENT_ERROR' };
      }
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Add reaction to post - auto-queues if offline
   */
  async addReaction({ postId, reactionType, tempId }) {
    const mutation = {
      type: 'feed:addReaction',
      payload: { postId, reactionType, tempId },
      idempotentKey: `feed:addReaction:${postId}:${reactionType}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!this.#connectivity.isOnline()) {
      await this.#outbox.enqueue(mutation);
      return { success: true, data: { status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.post(`/posts/${postId}/reactions`, { reactionType });
      return { success: true, data: null };
    } catch (err) {
      if (err?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        return { success: false, error: err, code: err.status || 'CLIENT_ERROR' };
      }
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Remove reaction from post
   */
  async removeReaction(postId, reactionType) {
    const mutation = {
      type: 'feed:removeReaction',
      payload: { postId, reactionType },
      idempotentKey: `feed:removeReaction:${postId}:${reactionType}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!this.#connectivity.isOnline()) {
      await this.#outbox.enqueue(mutation);
      return { success: true, data: { status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete(`/posts/${postId}/reactions/${reactionType}`);
      return { success: true, data: null };
    } catch (err) {
      if (err?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        return { success: false, error: err, code: err.status || 'CLIENT_ERROR' };
      }
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Create a comment - auto-queues if offline, rolls back on 4xx
   */
  async createComment(comment) {
    const tempId = comment.tempId || `temp-${Date.now()}`;

    const mutation = {
      type: 'feed:createComment',
      payload: { ...comment, tempId },
      idempotentKey: `feed:createComment:${tempId}`,
      clientTimestamp: comment.clientTimestamp || Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!this.#connectivity.isOnline()) {
      await this.#outbox.enqueue(mutation);
      return { success: true, data: { ...comment, id: tempId, status: 'pending' } };
    }

    // Snapshot not needed for comment (no optimistic insert into feed cache here)
    try {
      const { NetworkService } = await import('@/modules/network');
      const response = await NetworkService.post(`/posts/${comment.postId}/comments`, comment);
      const serverComment = response.data;
      if (!serverComment || !serverComment.id) {
        throw new Error('Server response missing comment id');
      }
      return { success: true, data: serverComment };
    } catch (err) {
      if (err?.isClientError?.() || (err?.status >= 400 && err?.status < 500)) {
        return { success: false, error: err, code: err.status || 'CLIENT_ERROR' };
      }
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Flush outbox - called automatically on reconnect
   */
  async flushOutbox() {
    return this.#outbox.flush();
  }

  /**
   * Clear ephemeral cache (for unmount)
   */
  async clearEphemeralCache() {
    // Clear any pending optimistic updates
  }

  destroy() {
    this.#outbox.destroy();
  }
}

// Shared cache key builders for cross-repo invalidation
export const postCacheKeys = {
  feed: ["posts"],
  byUser: (userId) => ["posts", userId],
  byId: (postId) => ["posts", postId],
  saved: ["posts", "saved"],
  replied: ["posts", "replied"],
};

export const postRepository = new PostRepository();
