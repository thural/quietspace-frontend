import { fetchCreateRepost } from "@/api/requests/postRequests";
import { postRepository } from "@feed-domain/repository/postRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class RepostService {
  #repo;
  #abortController;

  constructor(repository = postRepository) {
    this.#repo = repository;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async createRepost(repostData, { signal } = {}) {
    try {
      const data = await fetchCreateRepost(repostData, { signal: signal || this.signal });
      this.#repo.insertPost(data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.VALIDATION_FAILED,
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

export const repostService = new RepostService();

export function createMockRepostService(overrides = {}) {
  return {
    createRepost: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}