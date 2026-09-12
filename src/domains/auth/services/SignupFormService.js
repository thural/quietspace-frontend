import { authService } from "@/services/auth/AuthService";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class SignupFormService {
  #authService;
  #validation;

  constructor(authServiceInstance = authService, validation = ValidationService) {
    this.#authService = authServiceInstance;
    this.#validation = validation;
  }

  async submitSignup(formData) {
    // Validate required fields
    const usernameValidation = this.#validation.validateRequired(formData.username, 'username');
    if (usernameValidation && !usernameValidation.valid) {
      return {
        success: false,
        error: usernameValidation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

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

    if (formData.password !== formData.confirmPassword) {
      return {
        success: false,
        error: "Passwords don't match, please try again",
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    try {
      const result = await this.#authService.signup(formData);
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

export const signupFormService = new SignupFormService();

export function createMockSignupFormService(overrides = {}) {
  return {
    submitSignup: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}