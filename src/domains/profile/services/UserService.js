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

  constructor(repository = userRepository) {
    this.#repo = repository;
  }

  async getCurrentUser() {
    try {
      const data = await fetchUser();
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

  async queryUsers(queryText) {
    try {
      const data = await fetchUsersByQuery(queryText);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getUserById(userId) {
    try {
      const data = await fetchUserById(userId);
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

  async getFollowers(userId, pageParam = 0) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchFollowers(userId, pageParams);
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

  async getFollowings(userId, pageParam = 0) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchFollowings(userId, pageParams);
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

  async toggleFollow(userId) {
    try {
      const data = await fetchToggleFollow(userId);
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

  async blockUser(userId) {
    try {
      const data = await fetchBlockUserById(userId);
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

  destroy() {}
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