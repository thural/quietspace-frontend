import { fetchLogin, fetchSignup, fetchActivation, fetchLogout, fetchAccessToken, fetchSessions, revokeSession, revokeAllSessions } from "@/api/requests/authRequests";
import { validateRefreshToken } from "@/modules/auth";
import { emit, EVENT } from "@/core/EventBus";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";
import { toResult } from "@/modules/result";

export class AuthService {
  #abortController;
  #refreshIntervalId = 0;
  #refreshInterval = 490000;
  #channel = new BroadcastChannel('auth:session');
  #maxConcurrentSessions = 5;

  constructor() {
    this.#abortController = new AbortController();
    this.signal = this.#abortController.signal;
    this.#channel.onmessage = (e) => {
      if (e.data.type === 'LOGOUT') this.signout(false);
      if (e.data.type === 'TOKEN_REFRESHED') this.#updateTokens(e.data.tokens);
    }
  }

  #updateTokens(tokens) {
    // Update tokens in store - the store will be updated by the caller
    // This is called when another tab refreshes the token
  }

  setMaxConcurrentSessions(limit) {
    this.#maxConcurrentSessions = limit;
    return {success: true, data: undefined};
  }

  async getSessionCount() {
    const result = await fetchSessions();
    if (result.success) {
      return {success: true, data: result.data.length};
    }
    return {success: false, error: 'Failed to fetch sessions'};
  }

  async enforceSessionLimit() {
    const result = await fetchSessions();
    if (!result.success) return {success: false, error: 'Failed to fetch sessions'};

    const sessions = result.data;
    if (sessions.length >= this.#maxConcurrentSessions) {
      // Sort by last active, oldest first
      const sorted = sessions.sort((a, b) => new Date(a.lastActive) - new Date(b.lastActive));
      const toRevoke = sessions.slice(0, sessions.length - this.#maxConcurrentSessions + 1);
      
      for (const session of toRevoke) {
        await revokeSession(session.id);
      }
    }
    return {success: true, data: undefined};
  }

  async changePassword(currentPassword, newPassword) {
    // This would call a change password API endpoint
    // For now, we'll use the existing API structure
    const result = await toResult(() => fetch('/api/v1/auth/change-password', {
      method: 'POST',
      credentials: 'include',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({currentPassword, newPassword})
    }));
    
    if (result.success) {
      // Revoke all other sessions when password changes
      await revokeAllSessions();
      // Also sign out current session since cookies are cleared
      await this.signout();
      return {success: true, data: {message: 'Password changed. Please log in again.'}};
    }
    return {success: false, error: 'Failed to change password', code: DomainErrorCode.SERVER_ERROR};
  }

  async authenticate(formData, {signal} = {}) {
    const result = await toResult(() => fetchLogin(formData, {signal: signal || this.signal}));
    
    if (result.success && result.data) {
      // Check if email is verified
      if (result.data.emailVerified === false) {
        return {
          success: false,
          error: 'Email not verified. Please check your inbox for the verification link.',
          code: DomainErrorCode.EMAIL_NOT_VERIFIED,
          emailVerified: false,
        };
      }
    }
    
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async signup(formData, {signal} = {}) {
    const result = await toResult(() => fetchSignup(formData, {signal: signal || this.signal}));
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async activate(code, {signal} = {}) {
    const result = await toResult(() => fetchActivation(code, {signal: signal || this.signal}));
    return {
      success: result.success,
      data: result.data,
      error: result.error,
      code: result.success ? undefined : DomainErrorCode.VALIDATION_FAILED,
    };
  }

  async signout({signal} = {}) {
    try {
      const result = await toResult(() => fetchLogout(null, {signal: signal || this.signal}));
      // Cookies are cleared by the server via Set-Cookie headers
      emit(EVENT.USER_LOGOUT, {timestamp: Date.now()});
      return {
        success: result.success,
        data: result.data,
        error: result.error,
        code: result.success ? undefined : DomainErrorCode.SERVER_ERROR,
      };
    } catch (e) {
      emit(EVENT.AUTH_ERROR, {action: 'signout', error: e});
      return {
        success: false,
        error: e.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  async refreshAccessToken({signal} = {}) {
    const result = await toResult(() => fetchAccessToken(null, {signal: signal || this.signal}));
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
    return {success: true, data: undefined};
  }

  stopTokenAutoRefresh() {
    if (this.#refreshIntervalId) {
      clearInterval(this.#refreshIntervalId);
      this.#refreshIntervalId = 0;
    }
    return {success: true, data: undefined};
  }

  broadcastLogout() {
    this.#channel.postMessage({type: 'LOGOUT'});
    this.signout(false);
  }

  async fetchAndRefreshToken({signal} = {}) {
    const result = await this.refreshAccessToken({signal});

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
    this.#channel.close();
    return {success: true, data: undefined};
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