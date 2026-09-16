import { invalidateQueries } from "@/modules/cache";

let stompEventBusInitialized = false;

export class ReactionRepository {
  // Reactions don't have a dedicated cache; they invalidate post cache
  // This repository exists for API consistency and future extensibility

  #initialized = false;

  #ensureInitialized() {
    if (this.#initialized) return Promise.resolve();
    
    return import('@/core/EventBus').then(({ EVENT, on }) => {
      on(EVENT.feed.POST_DELETED, ({ postId }) => {
        this.invalidatePostCache(postId);
      });
    }).then(() => {
      this.#initialized = true;
    });
  }

  invalidatePostCache(postId) {
    // Import dynamically to avoid circular dependency
    return import('@/modules/cache').then(({ invalidateQueries }) => {
      import('@feed-domain/repository/postRepository').then(({ postCacheKeys }) => {
        invalidateQueries(['posts', postId]);
      });
    });
  }

  invalidateFeedCache() {
    import('@/modules/cache').then(({ invalidateQueries }) => {
      invalidateQueries(['posts']);
    });
  }

  invalidateUserPostsCache(userId) {
    import('@/modules/cache').then(({ invalidateQueries }) => {
      invalidateQueries(['posts', userId]);
    });
  }
}

export const reactionRepository = new ReactionRepository();