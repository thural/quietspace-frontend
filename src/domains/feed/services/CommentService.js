import {
  fetchCommentsByPostId,
  fetchCreateComment,
  fetchDeleteComment,
  fetchLatestComment,
} from "@/api/requests/commentRequests";
import { commentRepository } from "@feed-domain/repository/commentRepository";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class CommentService {
  #repo;

  constructor(repository = commentRepository) {
    this.#repo = repository;
  }

  async getCommentsByPostId(postId) {
    try {
      const data = await fetchCommentsByPostId(postId);
      this.#repo.setPostComments(postId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async getLatestComment(userId, postId) {
    try {
      const data = await fetchLatestComment(userId, postId);
      this.#repo.setPostComments(postId, data);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async postComment(commentData) {
    try {
      const data = await fetchCreateComment(commentData);
      this.#repo.insertComment(commentData.postId, data);
      emit(EVENT.COMMENT_CREATED, { comment: data, postId: commentData.postId });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }
  }

  async deleteComment(commentId, postId) {
    try {
      const data = await fetchDeleteComment(commentId);
      this.#repo.removeComment(postId, commentId);
      emit(EVENT.COMMENT_DELETED, { commentId });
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

export const commentService = new CommentService();

export function createMockCommentService(overrides = {}) {
  return {
    getCommentsByPostId: async () => ({ success: true, data: [] }),
    getLatestComment: async () => ({ success: true, data: null }),
    postComment: async () => ({ success: true, data: {} }),
    deleteComment: async () => ({ success: true, data: null }),
    destroy: () => {},
    ...overrides,
  };
}