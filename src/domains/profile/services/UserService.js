import {
  fetchBlockUserById,
  fetchFollowers,
  fetchFollowings,
  fetchToggleFollow,
  fetchUser,
  fetchUserById,
  fetchUsersByQuery
} from "@/api/requests/userRequests";
import { userRepository } from "@profile-domain/repository/userRepository";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { buildPageParams } from "@/modules/fetch";

export class UserService {
  #repo;
  #abortController;

  constructor(repository = userRepository) {
    this.#repo = repository;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async getCurrentUser({ signal } = {}) {
    try {
      const data = await fetchUser({ signal: signal || this.signal });
      this.#repo.setCurrentUser(data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async queryUsers(queryText, { signal } = {}) {
    try {
      const data = await fetchUsersByQuery(queryText, { signal: signal || this.signal });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getUserById(userId, { signal } = {}) {
    try {
      const data = await fetchUserById(userId, { signal: signal || this.signal });
      this.#repo.setUserById(userId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getFollowers(userId, pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchFollowers(userId, pageParams, { signal: signal || this.signal });
      this.#repo.setFollowers(userId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getFollowings(userId, pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchFollowings(userId, pageParams, { signal: signal || this.signal });
      this.#repo.setFollowings(userId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async toggleFollow(userId, { signal } = {}) {
    try {
      const data = await fetchToggleFollow(userId, { signal: signal || this.signal });
      this.#repo.invalidateFollowingsCache(userId);
      this.#repo.invalidateFollowersCache(userId);
      const nowFollowing = data?.following ?? data?.isFollowing ?? true;
      if (nowFollowing) {
        emit(EVENT.USER_FOLLOWED, { userId, followedAt: Date.now() });
      } else {
        emit(EVENT.USER_UNFOLLOWED, { userId, unfollowedAt: Date.now() });
      }
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  async blockUser(userId, { signal } = {}) {
    try {
      const data = await fetchBlockUserById(userId, { signal: signal || this.signal });
      this.#repo.invalidateFollowingsCache(userId);
      this.#repo.invalidateFollowersCache(userId);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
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

export const userService = new UserService();

export function createMockUserService(overrides = {}) {
  return {
    getCurrentUser: async () => ({ success: true, data: {} }),
    queryUsers: async () => ({ success: true, data: { content: [] } }),
    getUserById: async () => ({ success: true, data: {} }),
    getFollowers: async () => ({ success: true, data: [] }),
    getFollowings: async () => ({ success: true, data: [] }),
    toggleFollow: async () => ({ success: true, data: {} }),
    blockUser: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}