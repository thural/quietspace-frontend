import { fetchPosts } from "@/api/requests/postRequests";
import { postRepository } from "@feed-domain/repository/postRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class FeedService {
  #repo;
  #abortController;

  constructor(repository = postRepository) {
    this.#repo = repository;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async loadFeed(pageParam = 0, { signal } = {}) {
    try {
      const data = await fetchPosts(pageParam, { signal: signal || this.signal });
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

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  destroy() {
    this.abort();
  }
}

export const feedService = new FeedService();

export function createMockFeedService(overrides = {}) {
  return {
    loadFeed: async () => ({ success: true, data: [] }),
    destroy: () => {},
    ...overrides,
  };
}