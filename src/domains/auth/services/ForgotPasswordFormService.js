import { fetchForgotPassword } from "@/api/requests/authRequests";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { toResult } from "@/modules/result";

export class ForgotPasswordFormService {
  #validation;

  constructor(validation = ValidationService) {
    this.#validation = validation;
  }

  async submitForgotPassword(email) {
    const emailValidation = this.#validation.validateEmail(email);
    if (emailValidation && !emailValidation.valid) {
      return {
        success: false,
        error: emailValidation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    try {
      const result = await toResult(() => fetchForgotPassword(email));
      return {
        success: result.success,
        data: result.data,
        error: result.error,
        code: result.success ? undefined : DomainErrorCode.SERVER_ERROR,
      };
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

export const forgotPasswordFormService = new ForgotPasswordFormService();

export function createMockForgotPasswordFormService(overrides = {}) {
  return {
    submitForgotPassword: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}