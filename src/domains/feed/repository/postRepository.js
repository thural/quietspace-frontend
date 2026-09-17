import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";
import { DomainErrorCode } from "@/modules/error/domainErrorCode.js";
import { EVENT, emitTyped } from "@/core/EventBus";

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
  #snapshotMap = new Map();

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
   * Replace optimistic tempId entry with server-confirmed entity
   * @param {string} tempId - Temporary ID
   * @param {Object} serverPost - Server response with real ID
   * @param {Function} [onReconciled] - Optional callback after reconciliation
   */
  _replaceOptimisticPost(tempId, serverPost, onReconciled) {
    const keysToCheck = [this.#keys.feed, this.#keys.saved, this.#keys.replied];
    for (const key of keysToCheck) {
      const data = getQueryData(key);
      if (!data) continue;
      const hasTemp = data.pages.some(page => DataUtils.isPageIncludesEntity(page, tempId));
      if (!hasTemp) continue;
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
    
    // Notify reconciliation complete
    onReconciled?.(serverPost);
    // Emit domain event for observability
    try {
      emitTyped(EVENT.feed.POST_RECONCILED, { postId: serverPost.id, tempId });
    } catch { /* ignore emit errors */ }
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

    this.#takeSnapshot(mutation.mutationId, this.#keys.feed);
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
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        this.#restoreSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        this.#discardSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
      }
      this.#discardSnapshot(mutation.mutationId);
      return { success: false, error: err, code };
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

    this.#takeSnapshot(mutation.mutationId, this.#keys.feed);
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
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        this.#restoreSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        this.#discardSnapshot(mutation.mutationId);
        return { success: false, error: err, code };
      }
      this.#discardSnapshot(mutation.mutationId);
      return { success: false, error: err, code };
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
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code };
      }
      return { success: false, error: err, code };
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
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code };
      }
      return { success: false, error: err, code };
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
      const code = this.#mapErrorToCode(err);
      if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
        return { success: false, error: err, code };
      }
      if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
        await this.#outbox.enqueue(mutation);
        return { success: false, error: err, code };
      }
      return { success: false, error: err, code };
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
    this.#snapshotMap.clear();
  }

  #takeSnapshot(mutationId, queryKey) {
    this.#snapshotMap.set(mutationId, { queryKey, data: getQueryData(queryKey) });
  }

  #restoreSnapshot(mutationId) {
    const snapshot = this.#snapshotMap.get(mutationId);
    if (snapshot) {
      setQueryData(snapshot.queryKey, snapshot.data);
      this.#snapshotMap.delete(mutationId);
    }
  }

  #discardSnapshot(mutationId) {
    this.#snapshotMap.delete(mutationId);
  }

  #mapErrorToCode(err) {
    if (!err) return DomainErrorCode.UNKNOWN_ERROR || 'UNKNOWN_ERROR';
    const status = err.status;
    if (status >= 400 && status < 500) {
      if (status === 401 || status === 403) return DomainErrorCode.UNAUTHORIZED;
      if (status === 400 || status === 404 || status === 422) return DomainErrorCode.VALIDATION_FAILED;
      return DomainErrorCode.SERVER_ERROR;
    }
    if (status >= 500) return DomainErrorCode.SERVER_ERROR;
    if (err.isNetworkError?.() || !status) return DomainErrorCode.NETWORK_ERROR;
    return DomainErrorCode.UNKNOWN_ERROR || 'UNKNOWN_ERROR';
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
