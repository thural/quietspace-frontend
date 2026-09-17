import { fetchLogin, fetchSignup, fetchActivation, fetchLogout, fetchAccessToken } from "@/api/requests/authRequests";
import { extractRefreshToken, validateRefreshToken, getRefreshToken, setRefreshToken, clearAuthTokens } from "@/modules/auth";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { toResult } from "@/modules/result";

export class AuthService {
  #refreshIntervalId = 0;
  #refreshInterval = 490000;
  #abortController;

  constructor() {
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
  }

  setRefreshInterval(interval) {
    this.#refreshInterval = interval;
    return { success: true, data: undefined };
  }

  async authenticate(formData, { signal } = {}) {
    const result = await toResult(() => fetchLogin(formData, { signal: signal || this.signal }));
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

  async signup(formData, { signal } = {}) {
    const result = await toResult(() => fetchSignup(formData, { signal: signal || this.signal }));
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async activate(code, { signal } = {}) {
    const result = await toResult(() => fetchActivation(code, { signal: signal || this.signal }));
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async signout({ signal } = {}) {
    try {
      const refreshToken = validateRefreshToken(getRefreshToken());
      const result = await toResult(() => fetchLogout(refreshToken, { signal: signal || this.signal }));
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

  async refreshAccessToken(refreshToken, { signal } = {}) {
    const result = await toResult(() => fetchAccessToken(refreshToken, { signal: signal || this.signal }));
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

  async fetchAndRefreshToken({ signal } = {}) {
    const refreshToken = validateRefreshToken(getRefreshToken());
    const result = await this.refreshAccessToken(refreshToken, { signal });

    if (result.success) {
      // The store will be updated by the caller
      return result;
    } else {
      return result;
    }
  }

  abort() {
    this.#abortController.abort();
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
    this.stopTokenAutoRefresh();
  }

  destroy() {
    this.abort();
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