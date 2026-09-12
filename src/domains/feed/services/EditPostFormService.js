import { postService } from "@/services/post/PostService";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class EditPostFormService {
  #postService;
  #validation;

  constructor(postServiceInstance = postService, validation = ValidationService) {
    this.#postService = postServiceInstance;
    this.#validation = validation;
  }

  async submitEdit(postId, postData) {
    // Validate required fields
    const validation = this.#validation.validateRequired(postData.text, 'text');
    if (validation && !validation.valid) {
      return {
        success: false,
        error: validation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    try {
      const result = await this.#postService.editPost(postData, postId);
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

export const editPostFormService = new EditPostFormService();

export function createMockEditPostFormService(overrides = {}) {
  return {
    submitEdit: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}