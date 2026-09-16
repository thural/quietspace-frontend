import { invalidateQueries } from "@/modules/cache";
import { EVENT, on } from "@/core/EventBus";

export class ReactionRepository {
  #initialized = false;
  #unsubscribe = null;

  mount() {
    if (this.#initialized) return;
    this.#unsubscribe = on(EVENT.feed.POST_DELETED, ({ detail }) => {
      const postId = detail?.postId;
      if (postId) this.invalidatePostCache(postId);
    });
    this.#initialized = true;
  }

  unmount() {
    if (this.#unsubscribe) {
      this.#unsubscribe();
      this.#unsubscribe = null;
    }
    this.#initialized = false;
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
