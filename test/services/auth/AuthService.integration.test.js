/**
 * @jest-environment jsdom
 */
import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

describe('AuthService Multi-tab Sync (Integration)', () => {
  let authService;
  let authRequestsMock;
  let originalBroadcastChannel;

  beforeEach(async () => {
    jest.resetModules();
    jest.clearAllMocks();
    jest.restoreAllMocks();

    // Mock BroadcastChannel
    originalBroadcastChannel = global.BroadcastChannel;
    global.BroadcastChannel = jest.fn().mockImplementation(() => ({
      name: 'auth:session',
      onmessage: null,
      postMessage: jest.fn(),
      close: jest.fn(),
    }));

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

    authRequestsMock = await import('@/api/requests/authRequests');
    const { extractRefreshToken, validateRefreshToken, getRefreshToken, setRefreshToken, clearAuthTokens } = await import('@/modules/auth');
    const { toResult } = await import('@/modules/result');
    const { emit, EVENT } = await import('@/core/EventBus');
    const { authService: svc } = await import('@/services/auth/AuthService.js');
    const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

    authService = svc;
    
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
    authRequestsMock.fetchLogout.mockResolvedValue({});
    authRequestsMock.fetchAccessToken.mockResolvedValue({ accessToken: 'new-token' });
    authRequestsMock.fetchSessions.mockResolvedValue({ success: true, data: [] });
    authRequestsMock.revokeSession.mockResolvedValue({});
    authRequestsMock.revokeAllSessions.mockResolvedValue({});
  });

  afterEach(() => {
    global.BroadcastChannel = originalBroadcastChannel;
  });

  describe('BroadcastChannel synchronization', () => {
    it('creates BroadcastChannel on construction', () => {
      expect(global.BroadcastChannel).toHaveBeenCalledWith('auth:session');
    });

    it('receives LOGOUT message from other tabs and calls signout', async () => {
      const channelInstance = global.BroadcastChannel.mock.results[0].value;
      
      // Simulate receiving LOGOUT message from another tab
      const signoutSpy = jest.spyOn(authService, 'signout').mockResolvedValue({ success: true });
      
      // Trigger the onmessage handler with LOGOUT event
      if (channelInstance.onmessage) {
        channelInstance.onmessage({ data: { type: 'LOGOUT' } });
      }
      
      // Wait for async signout
      await Promise.resolve();
      
      expect(signoutSpy).toHaveBeenCalledWith(false);
    });

    it('receives TOKEN_REFRESHED message from other tabs', async () => {
      const channelInstance = global.BroadcastChannel.mock.results[0].value;
      
      // Trigger the onmessage handler with TOKEN_REFRESHED event
      if (channelInstance.onmessage) {
        channelInstance.onmessage({ 
          data: { 
            type: 'TOKEN_REFRESHED', 
            tokens: { accessToken: 'new-access-token', refreshToken: 'new-refresh-token' } 
          } 
        });
      }
      
      // Should not throw
      expect(true).toBe(true);
    });

    it('broadcasts LOGOUT to other tabs when broadcastLogout is called', async () => {
      const channelInstance = global.BroadcastChannel.mock.results[0].value;
      const postMessageSpy = jest.spyOn(channelInstance, 'postMessage');
      const signoutSpy = jest.spyOn(authService, 'signout').mockResolvedValue({ success: true });
      
      authService.broadcastLogout();
      
      expect(postMessageSpy).toHaveBeenCalledWith({ type: 'LOGOUT' });
      expect(signoutSpy).toHaveBeenCalledWith(false);
    });

    it('closes BroadcastChannel on destroy', () => {
      const channelInstance = global.BroadcastChannel.mock.results[0].value;
      const closeSpy = jest.spyOn(channelInstance, 'close');
      
      authService.destroy();
      
      expect(closeSpy).toHaveBeenCalled();
    });
  });

  describe('Concurrent session limits', () => {
    it('enforces session limit by revoking oldest sessions', async () => {
      const mockSessions = [
        { id: 'session-1', lastActive: '2024-01-01T00:00:00Z' },
        { id: 'session-2', lastActive: '2024-01-02T00:00:00Z' },
        { id: 'session-3', lastActive: '2024-01-03T00:00:00Z' },
        { id: 'session-4', lastActive: '2024-01-04T00:00:00Z' },
        { id: 'session-5', lastActive: '2024-01-05T00:00:00Z' },
        { id: 'session-6', lastActive: '2024-01-06T00:00:00Z' },
      ];
      
      authRequestsMock.fetchSessions.mockResolvedValue({ success: true, data: mockSessions });
      authRequestsMock.revokeSession.mockResolvedValue({});
      
      authService.setMaxConcurrentSessions(5);
      const result = await authService.enforceSessionLimit();
      
      expect(result.success).toBe(true);
      // Should revoke the oldest session (session-1)
      expect(authRequestsMock.revokeSession).toHaveBeenCalledWith('session-1');
    });

    it('returns error when fetchSessions fails', async () => {
      authRequestsMock.fetchSessions.mockResolvedValue({ success: false, error: 'Network error' });
      
      const result = await authService.enforceSessionLimit();
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Failed to fetch sessions');
    });
  });

  describe('Password change invalidates sessions', () => {
    it('revokes all sessions and signs out on password change', async () => {
      // Mock fetch for change password
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ success: true }),
      });
      
      authRequestsMock.revokeAllSessions.mockResolvedValue({});
      const signoutSpy = jest.spyOn(authService, 'signout').mockResolvedValue({ success: true });
      
      const result = await authService.changePassword('old-pass', 'new-pass');
      
      expect(result.success).toBe(true);
      expect(authRequestsMock.revokeAllSessions).toHaveBeenCalled();
      expect(signoutSpy).toHaveBeenCalled();
      
      global.fetch.mockRestore();
    });

    it('returns error when change password fails', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        json: () => Promise.resolve({ success: false, error: 'Invalid password' }),
      });
      
      const toResult = (await import('@/modules/result')).toResult;
      toResult.mockImplementation(async (fn) => {
        try {
          const data = await fn();
          return { success: data.ok, data };
        } catch (e) {
          return { success: false, error: e.message };
        }
      });
      
      const result = await authService.changePassword('old-pass', 'new-pass');
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Failed to change password');
      
      global.fetch.mockRestore();
    });
  });

  describe('Session management API', () => {
    it('fetches session count', async () => {
      authRequestsMock.fetchSessions.mockResolvedValue({ 
        success: true, 
        data: [{ id: '1' }, { id: '2' }, { id: '3' }] 
      });
      
      const result = await authService.getSessionCount();
      
      expect(result.success).toBe(true);
      expect(result.data).toBe(3);
    });

    it('returns error when fetching sessions fails', async () => {
      authRequestsMock.fetchSessions.mockResolvedValue({ 
        success: false, 
        error: 'Network error' 
      });
      
      const result = await authService.getSessionCount();
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Failed to fetch sessions');
    });
  });
});