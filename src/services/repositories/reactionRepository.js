import { getQueryData, setQueryData, invalidateQuery } from "@/modules/cache";

export class ReactionRepository {
  // Reactions don't have a dedicated cache; they invalidate post cache
  // This repository exists for API consistency and future extensibility

  invalidatePostCache(postId) {
    invalidateQuery(["posts", postId]);
  }

  invalidateFeedCache() {
    invalidateQuery(["posts"]);
  }

  invalidateUserPostsCache(userId) {
    invalidateQuery(["posts", userId]);
  }
}

export const reactionRepository = new ReactionRepository();