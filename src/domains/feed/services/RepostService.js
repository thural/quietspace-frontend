import { fetchCreateRepost } from "@/api/requests/postRequests";
import { postRepository } from "@feed-domain/repository/postRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class RepostService {
  #repo;

  constructor(repository = postRepository) {
    this.#repo = repository;
  }

  async createRepost(repostData) {
    try {
      const data = await fetchCreateRepost(repostData);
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

  destroy() {}
}

export const repostService = new RepostService();

export function createMockRepostService(overrides = {}) {
  return {
    createRepost: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}