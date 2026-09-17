import { fetchReaction } from "@/api/requests/postRequests";
import { reactionRepository } from "@feed-domain/repository/reactionRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ReactionService {
  #repo;
  #abortController;

  constructor(repository = reactionRepository) {
    this.#repo = repository;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async toggleReaction(reactionBody, { signal } = {}) {
    try {
      const data = await fetchReaction(reactionBody, { signal: signal || this.signal });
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

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  destroy() {
    this.abort();
  }
}

export const reactionService = new ReactionService();

export function createMockReactionService(overrides = {}) {
  return {
    toggleReaction: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}