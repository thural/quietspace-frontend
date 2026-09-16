import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";
import { PersistenceService } from "@/modules/persistence";
import { ConnectivityService } from "@/modules/connectivity";
import { OfflineQueue } from "@/services/OfflineQueue.js";
import { EVENT, onTyped } from '@/core/events/DomainEvents.js';

export class PostRepository {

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

  // --- Offline Mutation Methods (Pattern B Outbox) ---

  /**
   * Create a post - auto-queues if offline
   * @param {Object} post - Post data with tempId
   * @returns {Promise<{success: boolean, data?: any, error?: any}>}
   */
  async createPost(post) {
    const isOnline = this.#connectivity.isOnline();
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
      // Optimistic update
      const optimisticPost = { ...post, id: tempId, status: 'pending', isOptimistic: true };
      this.insertPost(optimisticPost);
      return { success: true, data: { ...post, id: tempId, status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      const response = await NetworkService.post('/posts', post);
      // Replace optimistic with server response
      this.updatePost(response.data);
      return { success: true, data: response.data };
    } catch (err) {
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Delete a post - auto-queues if offline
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
      this.removePost(postId);
      return { success: true, data: { status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.delete(`/posts/${postId}`);
      this.removePost(postId);
      return { success: true, data: null };
    } catch (err) {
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
      // Optimistic update would be handled by service
      return { success: true, data: { status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      await NetworkService.post(`/posts/${postId}/reactions`, { reactionType });
      return { success: true, data: null };
    } catch (err) {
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
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Create a comment - auto-queues if offline
   */
  async createComment(comment) {
    const isOnline = this.#connectivity.isOnline();
    const tempId = comment.tempId || `temp-${Date.now()}`;

    const mutation = {
      type: 'feed:createComment',
      payload: { ...comment, tempId },
      idempotentKey: `feed:createComment:${tempId}`,
      clientTimestamp: comment.clientTimestamp || Date.now(),
      mutationId: crypto.randomUUID(),
    };

    if (!isOnline) {
      await this.#outbox.enqueue(mutation);
      return { success: true, data: { ...comment, id: tempId, status: 'pending' } };
    }

    try {
      const { NetworkService } = await import('@/modules/network');
      const response = await NetworkService.post(`/posts/${comment.postId}/comments`, comment);
      return { success: true, data: response.data };
    } catch (err) {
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