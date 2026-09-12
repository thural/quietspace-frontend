import { fetchPosts } from "@/api/requests/postRequests";
import { postRepository } from "@/services/repositories/postRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class FeedService {
  #repo;

  constructor(repository = postRepository) {
    this.#repo = repository;
  }

  async loadFeed(pageParam = 0) {
    try {
      const data = await fetchPosts(pageParam);
      this.#repo.setFeed(data);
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

export const feedService = new FeedService();

export function createMockFeedService(overrides = {}) {
  return {
    loadFeed: async () => ({ success: true, data: [] }),
    destroy: () => {},
    ...overrides,
  };
}