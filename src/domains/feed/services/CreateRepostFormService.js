import { repostService } from "@/services/repost/RepostService";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class CreateRepostFormService {
  #repostService;
  #validation;

  constructor(repostServiceInstance = repostService, validation = ValidationService) {
    this.#repostService = repostServiceInstance;
    this.#validation = validation;
  }

  async submitRepost(repostData) {
    // Validate required fields
    const validation = this.#validation.validateRequired(repostData.text, 'text');
    if (validation && !validation.valid) {
      return {
        success: false,
        error: validation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    try {
      const result = await this.#repostService.createRepost(repostData);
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

export const createRepostFormService = new CreateRepostFormService();

export function createMockCreateRepostFormService(overrides = {}) {
  return {
    submitRepost: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}