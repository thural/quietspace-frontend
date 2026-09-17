import { fetchVotePoll } from "@/api/requests/postRequests";
import { postRepository } from "@feed-domain/repository/postRepository";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class PollService {
  #repo;
  #abortController;

  constructor(repository = postRepository) {
    this.#repo = repository;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async votePoll(postId, voteData, { signal } = {}) {
    try {
      const data = await fetchVotePoll(voteData, { signal: signal || this.signal });
      // Update post cache with new poll data
      const post = this.#repo.getCachedPostById(postId);
      if (post) {
        this.#repo.updatePost(post);
      }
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

export const pollService = new PollService();

export function createMockPollService(overrides = {}) {
  return {
    votePoll: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}