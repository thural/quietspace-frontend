import { fetchLogin, fetchSignup, fetchActivation, fetchLogout, fetchAccessToken } from "@/api/requests/authRequests";
import { extractRefreshToken, validateRefreshToken, getRefreshToken, setRefreshToken, clearAuthTokens } from "@/modules/auth";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { toResult } from "@/modules/result";

export class AuthService {
  #refreshIntervalId = 0;
  #refreshInterval = 490000;

  setRefreshInterval(interval) {
    this.#refreshInterval = interval;
    return { success: true, data: undefined };
  }

  async authenticate(formData) {
    const result = await toResult(() => fetchLogin(formData));
    if (result.success) {
      setRefreshToken(extractRefreshToken(result.data));
    }
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async signup(formData) {
    const result = await toResult(() => fetchSignup(formData));
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async activate(code) {
    const result = await toResult(() => fetchActivation(code));
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async signout() {
    try {
      const refreshToken = validateRefreshToken(getRefreshToken());
      const result = await toResult(() => fetchLogout(refreshToken));
      clearAuthTokens();
      emit(EVENT.USER_LOGOUT, { timestamp: Date.now() });
      return {
        success: result.success,
        data: result.data,
        error: result.error,
        code: result.success ? undefined : DomainErrorCode.SERVER_ERROR,
      };
    } catch (e) {
      emit(EVENT.AUTH_ERROR, { action: 'signout', error: e });
      return {
        success: false,
        error: e.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  async refreshAccessToken(refreshToken) {
    const result = await toResult(() => fetchAccessToken(refreshToken));
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.UNAUTHORIZED,
    };
  }

  startTokenAutoRefresh(refreshInterval) {
    this.stopTokenAutoRefresh();
    this.#refreshInterval = refreshInterval || this.#refreshInterval;
    this.fetchAndRefreshToken();
    this.#refreshIntervalId = setInterval(() => this.fetchAndRefreshToken(), this.#refreshInterval);
    return { success: true, data: undefined };
  }

  stopTokenAutoRefresh() {
    if (this.#refreshIntervalId) {
      clearInterval(this.#refreshIntervalId);
      this.#refreshIntervalId = 0;
    }
    return { success: true, data: undefined };
  }

  async fetchAndRefreshToken() {
    const refreshToken = validateRefreshToken(getRefreshToken());
    const result = await this.refreshAccessToken(refreshToken);

    if (result.success) {
      // The store will be updated by the caller
      return result;
    } else {
      return result;
    }
  }

  destroy() {
    this.stopTokenAutoRefresh();
    return { success: true, data: undefined };
  }
}

export const authService = new AuthService();

export function createMockAuthService(overrides = {}) {
  return {
    authenticate: async () => ({ success: true, data: {} }),
    signup: async () => ({ success: true, data: {} }),
    activate: async () => ({ success: true, data: {} }),
    signout: async () => ({ success: true, data: null }),
    refreshAccessToken: async () => ({ success: true, data: {} }),
    setRefreshInterval: () => ({ success: true, data: undefined }),
    startTokenAutoRefresh: () => ({ success: true, data: undefined }),
    stopTokenAutoRefresh: () => ({ success: true, data: undefined }),
    fetchAndRefreshToken: async () => ({ success: true, data: {} }),
    destroy: () => ({ success: true, data: undefined }),
    ...overrides,
  };
}