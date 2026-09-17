import {
  fetchCreatePost,
  fetchDeletePost,
  fetchEditPost,
  fetchPostById,
  fetchPosts,
  fetchPostsByUserId,
  fetchRepliedPostsByUserId,
  fetchSavedPostsByUser,
  fetchSavePost,
  fetchPostQuery,
} from "@/api/requests/postRequests";
import { postRepository } from "@feed-domain/repository/postRepository";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { buildPageParams } from "@/modules/fetch";

export class PostService {
  #repo;
  #abortController;

  constructor(repository = postRepository) {
    this.#repo = repository;
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  async getPagedPosts(pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchPosts(pageParams, { signal: signal || this.signal });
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

  async getPostById(postId, { signal } = {}) {
    try {
      const data = await fetchPostById(postId, { signal: signal || this.signal });
      this.#repo.setPostById(postId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getPostsByUserId(userId, pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchPostsByUserId(userId, pageParams, { signal: signal || this.signal });
      this.#repo.setUserPosts(userId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getRepliedPostsByUserId(userId, pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchRepliedPostsByUserId(userId, pageParams, { signal: signal || this.signal });
      this.#repo.setRepliedPosts(userId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getSavedPostsByUserId(userId, pageParam = 0, { signal } = {}) {
    try {
      const pageParams = buildPageParams(pageParam, 9);
      const data = await fetchSavedPostsByUser(pageParams, { signal: signal || this.signal });
      this.#repo.setSavedPosts(data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async createPost(postData, { signal } = {}) {
    try {
      const data = await fetchCreatePost(postData, { signal: signal || this.signal });
      this.#repo.insertPost(data);
      emit(EVENT.POST_CREATED, { post: data, source: 'self' });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }
  }

  async editPost(postData, postId, { signal } = {}) {
    try {
      const data = await fetchEditPost(postData, postId, { signal: signal || this.signal });
      this.#repo.updatePost(data);
      emit(EVENT.POST_UPDATED, { postId, post: data });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }
  }

  async deletePost(postId, { signal } = {}) {
    try {
      const data = await fetchDeletePost(postId, { signal: signal || this.signal });
      this.#repo.removePost(postId);
      emit(EVENT.POST_DELETED, { postId });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  async savePost(postId, { signal } = {}) {
    try {
      const data = await fetchSavePost(postId, { signal: signal || this.signal });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  async queryPosts(queryText, { signal } = {}) {
    try {
      const data = await fetchPostQuery(queryText, { signal: signal || this.signal });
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

export const postService = new PostService();

export function createMockPostService(overrides = {}) {
  return {
    getPagedPosts: async () => ({ success: true, data: [] }),
    getPostById: async () => ({ success: true, data: {} }),
    getPostsByUserId: async () => ({ success: true, data: [] }),
    getRepliedPostsByUserId: async () => ({ success: true, data: [] }),
    getSavedPostsByUserId: async () => ({ success: true, data: [] }),
    createPost: async () => ({ success: true, data: {} }),
    editPost: async () => ({ success: true, data: {} }),
    deletePost: async () => ({ success: true, data: null }),
    savePost: async () => ({ success: true, data: {} }),
    queryPosts: async () => ({ success: true, data: { content: [] } }),
    destroy: () => {},
    ...overrides,
  };
}