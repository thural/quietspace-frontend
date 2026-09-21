import { fetchResetPassword } from "@/api/requests/authRequests";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { toResult } from "@/modules/result";
import { passwordHistoryService } from "@/modules/auth/PasswordHistoryService.js";
import { haveIBeenPwnedService } from "@/modules/auth/HaveIBeenPwnedService.js";

export class ResetPasswordFormService {
  #validation;
  #passwordHistory;
  #hibp;

  constructor(validation = ValidationService, passwordHistory = passwordHistoryService, hibp = haveIBeenPwnedService) {
    this.#validation = validation;
    this.#passwordHistory = passwordHistory;
    this.#hibp = hibp;
  }

  async submitResetPassword(token, newPassword, confirmPassword) {
    if (newPassword !== confirmPassword) {
      return {
        success: false,
        error: 'Passwords do not match',
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    const passwordValidation = this.#validation.validatePasswordStrength(newPassword);
    if (passwordValidation && !passwordValidation.valid) {
      return {
        success: false,
        error: passwordValidation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    // Check password history
    const newPasswordHash = await this.#hashPassword(newPassword);
    if (this.#passwordHistory.isPasswordReused(newPasswordHash)) {
      return {
        success: false,
        error: 'This password has been used recently. Please choose a different password.',
        code: DomainErrorCode.PASSWORD_REUSED,
      };
    }

    // Check HaveIBeenPwned
    const hibpResult = await this.#hibp.checkPassword(newPassword);
    if (hibpResult.pwned) {
      return {
        success: false,
        error: `This password has appeared in ${hibpResult.count} data breaches. Please choose a different password.`,
        code: DomainErrorCode.PASSWORD_PWNED,
      };
    }

    try {
      const result = await toResult(() => fetchResetPassword(token, newPassword));
      
      if (result.success) {
        // Add new password to history
        this.#passwordHistory.addPasswordHash(newPasswordHash);
      }
      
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

  async #hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  destroy() {}
}

export const resetPasswordFormService = new ResetPasswordFormService();

export function createMockResetPasswordFormService(overrides = {}) {
  return {
    submitResetPassword: async () => ({ success: true, data: {} }),
    destroy: () => {},
    ...overrides,
  };
}