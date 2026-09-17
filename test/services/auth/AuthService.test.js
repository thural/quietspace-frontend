import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/authRequests', () => ({
  fetchLogin: jest.fn(),
  fetchSignup: jest.fn(),
  fetchActivation: jest.fn(),
  fetchLogout: jest.fn(),
  fetchAccessToken: jest.fn(),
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

const authRequestsMock = await import('@/api/requests/authRequests');
const { extractRefreshToken, validateRefreshToken, getRefreshToken, setRefreshToken, clearAuthTokens } = await import('@/modules/auth');
const { toResult } = await import('@/modules/result');
const { emit, EVENT } = await import('@/core/EventBus');
const { authService } = await import('@/services/auth/AuthService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('AuthService', () => {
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
    authRequestsMock.fetchLogout.mockResolvedValue({});
    authRequestsMock.fetchAccessToken.mockResolvedValue({ accessToken: 'new-token' });
  });

  describe('authenticate', () => {
    it('authenticates user and sets refresh token on success', async () => {
      const formData = { email: 'test@test.com', password: 'pass' };
      const mockResult = { accessToken: 'token', refreshToken: 'refresh' };
      toResult.mockResolvedValue({ success: true, data: mockResult });

      const result = await authService.authenticate(formData);

      expect(toResult).toHaveBeenCalled();
      expect(extractRefreshToken).toHaveBeenCalledWith(mockResult);
      expect(setRefreshToken).toHaveBeenCalledWith('refresh');
      expect(result).toEqual({ success: true, data: mockResult, error: undefined, code: undefined });
    });

    it('returns error result on validation failure', async () => {
      toResult.mockResolvedValue({ success: false, error: 'invalid credentials' });

      const result = await authService.authenticate({ email: 'test@test.com' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('invalid credentials');
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('signup', () => {
    it('signs up user on success', async () => {
      const formData = { username: 'test', email: 'test@test.com', password: 'pass' };
      const mockResult = { userId: 'u1' };
      toResult.mockResolvedValue({ success: true, data: mockResult });

      const result = await authService.signup(formData);

      expect(toResult).toHaveBeenCalled();
      expect(result).toEqual({ success: true, data: mockResult, error: undefined, code: undefined });
    });

    it('returns error result on validation failure', async () => {
      toResult.mockResolvedValue({ success: false, error: 'user exists' });

      const result = await authService.signup({ email: 'test@test.com' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('activate', () => {
    it('activates account on success', async () => {
      toResult.mockResolvedValue({ success: true, data: { activated: true } });

      const result = await authService.activate('code123');

      expect(toResult).toHaveBeenCalled();
      expect(result).toEqual({ success: true, data: { activated: true }, error: undefined, code: undefined });
    });

    it('returns error result on validation failure', async () => {
      toResult.mockResolvedValue({ success: false, error: 'invalid code' });

      const result = await authService.activate('invalid');

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('signout', () => {
    it('signs out user and clears tokens on success', async () => {
      const mockResult = { success: true };
      toResult.mockResolvedValue({ success: true, data: mockResult });

      const result = await authService.signout();

      expect(clearAuthTokens).toHaveBeenCalled();
      expect(emit).toHaveBeenCalledWith(EVENT.USER_LOGOUT, { timestamp: expect.any(Number) });
      expect(result).toEqual({ success: true, data: mockResult, error: undefined, code: undefined });
    });

    it('clears tokens and emits USER_LOGOUT on failure', async () => {
      toResult.mockResolvedValue({ success: false, error: 'logout failed' });

      const result = await authService.signout();

      expect(clearAuthTokens).toHaveBeenCalled();
      expect(emit).toHaveBeenCalledWith(EVENT.USER_LOGOUT, { timestamp: expect.any(Number) });
      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });

    it('emits AUTH_ERROR and returns error on exception', async () => {
      validateRefreshToken.mockImplementation(() => { throw new Error('exception'); });

      const result = await authService.signout();

      expect(emit).toHaveBeenCalledWith(EVENT.AUTH_ERROR, { action: 'signout', error: expect.any(Error) });
      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('refreshAccessToken', () => {
    it('refreshes token on success', async () => {
      const mockResult = { accessToken: 'new-token' };
      toResult.mockResolvedValue({ success: true, data: mockResult });

      const result = await authService.refreshAccessToken('refresh');

      expect(result).toEqual({ success: true, data: mockResult, error: undefined, code: undefined });
    });

    it('returns error on unauthorized', async () => {
      toResult.mockResolvedValue({ success: false, error: 'unauthorized' });

      const result = await authService.refreshAccessToken('refresh');

      expect(result.success).toBe(false);
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('startTokenAutoRefresh', () => {
    it('starts interval and fetches token immediately', () => {
      jest.useFakeTimers();
      const fetchAndRefreshTokenSpy = jest.spyOn(authService, 'fetchAndRefreshToken').mockResolvedValue({ success: true });
      const setIntervalSpy = jest.spyOn(global, 'setInterval');

      authService.startTokenAutoRefresh(1000);

      expect(fetchAndRefreshTokenSpy).toHaveBeenCalled();
      expect(setIntervalSpy).toHaveBeenCalled();

      jest.useRealTimers();
    });

    it('clears existing interval before starting new one', () => {
      jest.useFakeTimers();
      const clearIntervalSpy = jest.spyOn(global, 'clearInterval');
      authService.startTokenAutoRefresh(1000);
      authService.startTokenAutoRefresh(2000);

      expect(clearIntervalSpy).toHaveBeenCalled();

      jest.useRealTimers();
    });
  });

  describe('stopTokenAutoRefresh', () => {
    it('clears interval', () => {
      jest.useFakeTimers();
      const clearIntervalSpy = jest.spyOn(global, 'clearInterval');
      authService.startTokenAutoRefresh(1000);
      authService.stopTokenAutoRefresh();

      expect(clearIntervalSpy).toHaveBeenCalled();

      jest.useRealTimers();
    });
  });

  describe('fetchAndRefreshToken', () => {
    it('fetches and refreshes token on success', async () => {
      validateRefreshToken.mockReturnValue('refresh');
      getRefreshToken.mockReturnValue('refresh');
      authRequestsMock.fetchAccessToken.mockResolvedValue({ accessToken: 'new-token' });

      const result = await authService.fetchAndRefreshToken();

      expect(authRequestsMock.fetchAccessToken).toHaveBeenCalledWith('refresh', expect.objectContaining({ signal: expect.any(Object) }));
      expect(result.success).toBe(true);
      expect(result.data).toEqual({ accessToken: 'new-token' });
    });

    it('returns error on failure', async () => {
      validateRefreshToken.mockReturnValue('refresh');
      getRefreshToken.mockReturnValue('refresh');
      authRequestsMock.fetchAccessToken.mockRejectedValue(new Error('unauthorized'));

      const result = await authService.fetchAndRefreshToken();

      expect(authRequestsMock.fetchAccessToken).toHaveBeenCalledWith('refresh', expect.objectContaining({ signal: expect.any(Object) }));
      expect(result.success).toBe(false);
    });
  });

  describe('destroy', () => {
    it('stops auto refresh', () => {
      jest.useFakeTimers();
      const clearIntervalSpy = jest.spyOn(global, 'clearInterval');
      authService.startTokenAutoRefresh(1000);
      authService.destroy();

      expect(clearIntervalSpy).toHaveBeenCalled();
      jest.useRealTimers();
    });
  });
});
