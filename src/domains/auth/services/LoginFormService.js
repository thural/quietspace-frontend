import { authService } from "@/services/auth/AuthService";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { rateLimitService } from "@/modules/rate-limit/RateLimitService";

export class LoginFormService {
  #authService;
  #validation;
  #rateLimiter;

  constructor(authServiceInstance = authService, validation = ValidationService, rateLimiter = rateLimitService) {
    this.#authService = authServiceInstance;
    this.#validation = validation;
    this.#rateLimiter = rateLimiter;
  }

  async submitLogin(formData) {
    // Check rate limiting before attempting login
    const identifier = formData.email || 'unknown';
    const lockoutStatus = this.#rateLimiter.checkLockout(identifier, 'login');
    if (lockoutStatus.isLocked) {
      const remainingMinutes = Math.ceil(lockoutStatus.remainingMs / 60000);
      return {
        success: false,
        error: `Too many failed attempts. Please try again in ${remainingMinutes} minute(s).`,
        code: DomainErrorCode.RATE_LIMITED,
      };
    }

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
      
      if (result.success) {
        // Clear rate limit on successful login
        this.#rateLimiter.recordSuccess(identifier, 'login');
      } else {
        // Record failed attempt
        const rateLimitInfo = this.#rateLimiter.recordFailure(identifier, 'login');
        if (rateLimitInfo.isLocked) {
          const remainingMinutes = Math.ceil((rateLimitInfo.lockoutUntil - Date.now()) / 60000);
          return {
            success: false,
            error: `Too many failed attempts. Please try again in ${remainingMinutes} minute(s).`,
            code: DomainErrorCode.RATE_LIMITED,
          };
        }
      }
      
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