import { invalidateQueries } from "@/modules/cache";
import { EVENT, on } from "@/core/EventBus";

export class ReactionRepository {
  #initialized = false;

  constructor() {
    // Subscribe to cross-domain invalidation via EventBus (decoupled, no direct postCacheKeys import)
    // Lazy: only subscribe once per instance, safe for Jest as static import
    if (!this.#initialized) {
      on(EVENT.feed.POST_DELETED, ({ detail }) => {
        const postId = detail?.postId || detail?.postId;
        if (postId) this.invalidatePostCache(postId);
      });
      this.#initialized = true;
    }
  }

  invalidatePostCache(postId) {
    invalidateQueries(["posts", postId]);
  }

  invalidateFeedCache() {
    invalidateQueries(["posts"]);
  }

  invalidateUserPostsCache(userId) {
    invalidateQueries(["posts", userId]);
  }
}

export const reactionRepository = new ReactionRepository();
