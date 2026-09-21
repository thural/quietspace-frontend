import { authService } from "@/services/auth/AuthService";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { haveIBeenPwnedService } from "@/modules/auth/HaveIBeenPwnedService.js";

export class SignupFormService {
  #authService;
  #validation;
  #hibp;

  constructor(authServiceInstance = authService, validation = ValidationService, hibp = haveIBeenPwnedService) {
    this.#authService = authServiceInstance;
    this.#validation = validation;
    this.#hibp = hibp;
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

    // Check password strength
    const strengthValidation = this.#validation.validatePasswordStrength(formData.password);
    if (strengthValidation && !strengthValidation.valid) {
      return {
        success: false,
        error: strengthValidation.errors[0],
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

    // Check HaveIBeenPwned
    const hibpResult = await this.#hibp.checkPassword(formData.password);
    if (hibpResult.pwned) {
      return {
        success: false,
        error: `This password has appeared in ${hibpResult.count} data breaches. Please choose a different password.`,
        code: DomainErrorCode.PASSWORD_PWNED,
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