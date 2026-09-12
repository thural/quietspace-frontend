import { authService } from "@/services/auth/AuthService";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class LoginFormService {
  #authService;
  #validation;

  constructor(authServiceInstance = authService, validation = ValidationService) {
    this.#authService = authServiceInstance;
    this.#validation = validation;
  }

  async submitLogin(formData) {
    // Validate required fields
    const emailValidation = this.#validation.validateRequired(formData.email, 'email');
    if (emailValidation && !emailValidation.valid) {
      return {
        success: false,
        error: emailValidation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    const passwordValidation = this.#validation.validateRequired(formData.password, 'password');
    if (passwordValidation && !passwordValidation.valid) {
      return {
        success: false,
        error: passwordValidation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    try {
      const result = await this.#authService.authenticate(formData);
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

export const loginFormService = new LoginFormService();

export function createMockLoginFormService(overrides = {}) {
  return {
    submitLogin: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}