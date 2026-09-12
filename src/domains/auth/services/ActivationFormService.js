import { authService } from "@/services/auth/AuthService";
import { fetchResendCode } from "@/api/requests/authRequests";
import { ValidationService } from "@/modules/validation";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class ActivationFormService {
  #authService;
  #validation;
  #timerIntervalId = 0;
  #timerState = { days: 0, hours: 0, minutes: 0, seconds: 0, hasTimeOut: false };

  constructor(authServiceInstance = authService, validation = ValidationService) {
    this.#authService = authServiceInstance;
    this.#validation = validation;
  }

  calculateTimeLeft(period) {
    const difference = period - +new Date();
    if (difference > 0) {
      return {
        success: true,
        data: {
          hasTimeOut: false,
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        },
      };
    }
    return { success: true, data: { hasTimeOut: true, days: 0, hours: 0, minutes: 0, seconds: 0 } };
  }

  startTimer() {
    const expireDate = 15 * 60 * 1000 + +new Date();
    this.#timerState = this.calculateTimeLeft(expireDate).data;
    if (this.#timerIntervalId) clearInterval(this.#timerIntervalId);
    this.#timerIntervalId = setInterval(() => {
      this.#timerState = this.calculateTimeLeft(expireDate).data;
    }, 1000);
    return { success: true, data: undefined };
  }

  resetTimer() {
    this.startTimer();
    return { success: true, data: undefined };
  }

  get tokenTimer() {
    // Raw getter - intentional selector exemption (documented)
    return {
      timeLeft: this.#timerState,
      resetTimer: () => this.resetTimer(),
    };
  }

  async resendCode(email) {
    try {
      await fetchResendCode(email);
      this.resetTimer();
      return { success: true, data: undefined };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.NETWORK_ERROR,
      };
    }
  }

  async submitActivation(activationCode) {
    const validation = this.#validation.validateRequired(activationCode, 'activationCode');
    if (validation && !validation.valid) {
      return {
        success: false,
        error: validation.errors[0],
        code: DomainErrorCode.VALIDATION_FAILED,
      };
    }

    try {
      const result = await this.#authService.activate(activationCode);
      return result;
    } catch (error) {
      return {
        success: false,
        error: error.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  destroy() {
    if (this.#timerIntervalId) {
      clearInterval(this.#timerIntervalId);
      this.#timerIntervalId = 0;
    }
    return { success: true, data: undefined };
  }
}

export const activationFormService = new ActivationFormService();

export function createMockActivationFormService(overrides = {}) {
  return {
    tokenTimer: { timeLeft: { hasTimeOut: false }, resetTimer: () => {} },
    calculateTimeLeft: () => ({ success: true, data: { hasTimeOut: false, days: 0, hours: 0, minutes: 0, seconds: 0 } }),
    startTimer: () => ({ success: true, data: undefined }),
    resetTimer: () => ({ success: true, data: undefined }),
    resendCode: async () => ({ success: true, data: undefined }),
    submitActivation: async () => ({ success: true, data: {} }),
    destroy: () => ({ success: true, data: undefined }),
    ...overrides,
  };
}