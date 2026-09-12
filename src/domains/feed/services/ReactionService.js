import { fetchReaction } from "@/api/requests/postRequests";
import { reactionRepository } from "@feed-domain/repository/reactionRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ReactionService {
  #repo;

  constructor(repository = reactionRepository) {
    this.#repo = repository;
  }

  async toggleReaction(reactionBody) {
    try {
      const data = await fetchReaction(reactionBody);
      // Invalidate related caches
      if (reactionBody.contentId) {
        this.#repo.invalidatePostCache(reactionBody.contentId);
      }
      this.#repo.invalidateFeedCache();
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  destroy() {}
}

export const reactionService = new ReactionService();

export function createMockReactionService(overrides = {}) {
  return {
    toggleReaction: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}