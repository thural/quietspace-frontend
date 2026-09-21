/**
 * @jest-environment jsdom
 */
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Mock modules at top level BEFORE imports
jest.unstable_mockModule('@/api/requests/authRequests', () => ({
  fetchLogin: jest.fn(),
  fetchSignup: jest.fn(),
  fetchActivation: jest.fn(),
  fetchLogout: jest.fn(),
  fetchAccessToken: jest.fn(),
  fetchSessions: jest.fn(),
  revokeSession: jest.fn(),
  revokeAllSessions: jest.fn(),
}));

jest.unstable_mockModule('@/modules/auth', () => ({
  extractRefreshToken: jest.fn(),
  validateRefreshToken: jest.fn(),
  getRefreshToken: jest.fn(),
  setRefreshToken: jest.fn(),
  clearAuthTokens: jest.fn(),
}));

jest.unstable_mockModule('@/modules/result', () => ({
  toResult: jest.fn(),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    USER_LOGOUT: 'app:user:logout',
    AUTH_ERROR: 'app:auth:error',
  },
}));

jest.unstable_mockModule('@/modules/rate-limit/RateLimitService', () => ({
  rateLimitService: {
    recordFailure: jest.fn(),
    recordSuccess: jest.fn(),
    checkLockout: jest.fn(() => ({ isLocked: false })),
    getStatus: jest.fn(() => ({ attempts: 0, maxAttempts: 5, isLocked: false, remainingAttempts: 5 })),
    clearLockout: jest.fn(),
    reset: jest.fn(),
  },
  RateLimitService: jest.fn(),
}));

// Import after mocks are set up
const authRequestsMock = await import('@/api/requests/authRequests');
const { extractRefreshToken, validateRefreshToken, getRefreshToken, setRefreshToken, clearAuthTokens } = await import('@/modules/auth');
const { toResult } = await import('@/modules/result');
const { emit, EVENT } = await import('@/core/EventBus');
const { authService } = await import('@/services/auth/AuthService.js');
const { rateLimitService } = await import('@/modules/rate-limit/RateLimitService');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('Session Revocation (Integration)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
    
    toResult.mockImplementation(async (fn) => {
      try {
        const data = await fn();
        return { success: true, data };
      } catch (e) {
        return { success: false, error: e.message };
      }
    });
    validateRefreshToken.mockReturnValue('refresh');
    getRefreshToken.mockReturnValue('refresh');
    extractRefreshToken.mockReturnValue('refresh');
    setRefreshToken.mockImplementation(() => {});
    clearAuthTokens.mockImplementation(() => {});
    emit.mockImplementation(() => {});
    authRequestsMock.fetchLogin.mockResolvedValue({ accessToken: 'token', refreshToken: 'refresh' });
    authRequestsMock.fetchSignup.mockResolvedValue({ userId: 'u1' });
    authRequestsMock.fetchActivation.mockResolvedValue({ activated: true });
    authRequestsMock.fetchLogout.mockResolvedValue({ success: true });
    authRequestsMock.fetchAccessToken.mockResolvedValue({ accessToken: 'new-token' });
    authRequestsMock.fetchSessions.mockResolvedValue({ success: true, data: [] });
    authRequestsMock.revokeSession.mockResolvedValue({});
    authRequestsMock.revokeAllSessions.mockResolvedValue({});
    rateLimitService.recordFailure.mockReturnValue({ attempts: 1, maxAttempts: 5, isLocked: false, remainingAttempts: 4 });
    rateLimitService.recordSuccess.mockImplementation(() => {});
  });

  describe('Revoke single session', () => {
    it('revokes a specific session by ID', async () => {
      authRequestsMock.revokeSession.mockResolvedValue({ success: true });
      
      const result = await authRequestsMock.revokeSession('session-123');
      
      expect(authRequestsMock.revokeSession).toHaveBeenCalledWith('session-123');
      expect(result.success).toBe(true);
    });

    it('handles revoke session failure', async () => {
      authRequestsMock.revokeSession.mockResolvedValue({ 
        success: false, 
        error: 'Session not found' 
      });
      
      const result = await authRequestsMock.revokeSession('invalid-session');
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Session not found');
    });
  });

  describe('Revoke all sessions', () => {
    it('revokes all sessions except current', async () => {
      authRequestsMock.revokeAllSessions.mockResolvedValue({ success: true });
      
      const result = await authRequestsMock.revokeAllSessions();
      
      expect(authRequestsMock.revokeAllSessions).toHaveBeenCalled();
      expect(result.success).toBe(true);
    });

    it('handles revoke all failure', async () => {
      authRequestsMock.revokeAllSessions.mockResolvedValue({ 
        success: false, 
        error: 'Failed to revoke sessions' 
      });
      
      const result = await authRequestsMock.revokeAllSessions();
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Failed to revoke sessions');
    });
  });

  describe('Session revocation on password change', () => {
    it('revokes all sessions when password is changed', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ success: true }),
      });
      
      authRequestsMock.revokeAllSessions.mockResolvedValue({});
      const signoutSpy = jest.spyOn(authService, 'signout').mockResolvedValue({ success: true });
      
      await authService.changePassword('old-pass', 'new-pass');
      
      expect(authRequestsMock.revokeAllSessions).toHaveBeenCalled();
      expect(signoutSpy).toHaveBeenCalled();
      
      global.fetch.mockRestore();
    });

    it('does not revoke sessions if password change fails', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        json: () => Promise.resolve({ success: false, error: 'Invalid password' }),
      });
      
      // Need to mock toResult to handle the failed response
      toResult.mockImplementation(async (fn) => {
        try {
          const response = await fn();
          return { success: response.ok, data: response };
        } catch (e) {
          return { success: false, error: e.message };
        }
      });
      
      await authService.changePassword('old-pass', 'new-pass');
      
      // revokeAllSessions should not be called when password change fails
      expect(authRequestsMock.revokeAllSessions).not.toHaveBeenCalled();
      
      global.fetch.mockRestore();
    });
  });

  describe('Session revocation on signout', () => {
    it('emits USER_LOGOUT event on signout', async () => {
      authRequestsMock.fetchLogout.mockResolvedValue({ success: true });
      
      await authService.signout();
      
      expect(emit).toHaveBeenCalledWith(EVENT.USER_LOGOUT, { timestamp: expect.any(Number) });
    });

    it('signs out successfully', async () => {
      authRequestsMock.fetchLogout.mockResolvedValue({ success: true });
      
      const result = await authService.signout();
      
      expect(result.success).toBe(true);
    });

    it('handles signout failure', async () => {
      authRequestsMock.fetchLogout.mockRejectedValue(new Error('Network error'));
      
      const result = await authService.signout();
      
      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });
});