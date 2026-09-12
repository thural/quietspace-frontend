import { invalidateQueries } from "@/modules/cache";
import { postCacheKeys } from "@feed-domain/repository/postRepository";

export class ReactionRepository {
  // Reactions don't have a dedicated cache; they invalidate post cache
  // This repository exists for API consistency and future extensibility

  invalidatePostCache(postId) {
    invalidateQueries(postCacheKeys.byId(postId));
  }

  invalidateFeedCache() {
    invalidateQueries(postCacheKeys.feed);
  }

  invalidateUserPostsCache(userId) {
    invalidateQueries(postCacheKeys.byUser(userId));
  }
}

export const reactionRepository = new ReactionRepository();