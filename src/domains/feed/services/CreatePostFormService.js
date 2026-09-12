import { fetchCreatePost } from "@/api/requests/postRequests";
import { postService } from "@/domains/feed/services/PostService.js";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class CreatePostFormService {
  #postService;
  #validation;

  constructor(postServiceInstance = postService, validation = ValidationService) {
    this.#postService = postServiceInstance;
    this.#validation = validation;
  }

  async submitPost(postData, photoFile = null) {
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
      let data;
      if (photoFile) {
        const formData = new FormData();
        formData.append('post', new Blob([JSON.stringify(postData)], { type: 'application/json' }));
        formData.append('photoData', photoFile);
        data = await fetchCreatePost(formData);
      } else {
        const result = await this.#postService.createPost(postData);
        if (!result.success) return result;
        data = result.data;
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

  destroy() {}
}

export const createPostFormService = new CreatePostFormService();

export function createMockCreatePostFormService(overrides = {}) {
  return {
    submitPost: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}