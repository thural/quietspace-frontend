import { commentService } from "@/services/comment/CommentService";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class CreateCommentFormService {
  #commentService;
  #validation;

  constructor(commentServiceInstance = commentService, validation = ValidationService) {
    this.#commentService = commentServiceInstance;
    this.#validation = validation;
  }

  async submitComment(commentData) {
    // Validate required fields
    const validation = this.#validation.validateRequired(commentData.text, 'text');
    if (validation && !validation.valid) {
      return {
        success: false,
        error: validation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    try {
      const result = await this.#commentService.postComment(commentData);
      return result;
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

export const createCommentFormService = new CreateCommentFormService();

export function createMockCreateCommentFormService(overrides = {}) {
  return {
    submitComment: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}