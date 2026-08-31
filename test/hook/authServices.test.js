import { describe, it, expect, jest } from '@jest/globals';
import { on, EVENT, emit } from '@/core/EventBus';

jest.unstable_mockModule('@/utils/jwtAuthUtils', () => ({
  extractRefreshToken: jest.fn(() => 'refresh-token'),
  validateRefreshToken: jest.fn((token) => token),
}));

jest.unstable_mockModule('@/api/requests/authRequests', () => ({
  fetchLogin: jest.fn(() => ({ data: 'token-data' })),
  fetchSignup: jest.fn(() => ({ data: 'signup-data' })),
  fetchActivation: jest.fn(() => ({ data: 'activation-data' })),
  fetchLogout: jest.fn(),
  fetchAccessToken: jest.fn(() => ({ data: 'access-token-data' })),
  fetchResendCode: jest.fn(),
}));

jest.unstable_mockModule('@/utils/authStoreUtils', () => ({
  clearAuthTokens: jest.fn(),
  getRefreshToken: jest.fn(() => 'stored-refresh-token'),
  setRefreshToken: jest.fn(),
}));

jest.unstable_mockModule('@/utils/resultUtils', () => ({
  toResult: jest.fn(async (fn) => {
    try {
      const data = await fn();
      return { success: true, data };
    } catch (error) {
      return { success: false, error };
    }
  }),
}));

jest.unstable_mockModule('@/services/store/zustand', () => ({
  useAuthStore: {
    getState: jest.fn(() => ({
      isLoading: false,
      isError: false,
      error: null,
      data: null,
      // Simulate the real store wrapper: setAuthData broadcasts USER_LOGIN.
      setAuthData: jest.fn((data) => emit(EVENT.USER_LOGIN, { user: data, timestamp: Date.now() })),
      resetAuthData: jest.fn(),
    })),
    setState: jest.fn(),
  },
}));

const authRequestsMock = await import('@/api/requests/authRequests');
const authStoreUtilsMock = await import('@/utils/authStoreUtils');
const zustandMock = await import('@/services/store/zustand');

const { authenticate, signup, activate, signout } = await import('@/services/hook/auth/authActionsService.js');
const { tokenRefreshService } = await import('@/services/hook/auth/tokenRefreshService.js');
const { loginFormService } = await import('@/services/hook/auth/loginFormService.js');
const { signupFormService } = await import('@/services/hook/auth/signupFormService.js');
const { activationFormService } = await import('@/services/hook/auth/activationFormService.js');
const { jwtAuthService } = await import('@/services/hook/auth/jwtAuthService.js');

describe('authActionsService', () => {
  it('authenticate should return success result', async () => {
    const result = await authenticate({ email: 'a@b.com', password: 'pass' });
    expect(result.success).toBe(true);
    expect(authStoreUtilsMock.setRefreshToken).toHaveBeenCalled();
  });

  it('signup should return success result', async () => {
    const result = await signup({ username: 'alice' });
    expect(result.success).toBe(true);
  });

  it('activate should return success result', async () => {
    const result = await activate('123456');
    expect(result.success).toBe(true);
  });

  it('signout should clear auth tokens', async () => {
    await signout();
    expect(authStoreUtilsMock.clearAuthTokens).toHaveBeenCalled();
  });
});

describe('tokenRefreshService', () => {
  it('should return loadAccessToken and stopTokenAutoRefresh', () => {
    const result = tokenRefreshService();
    expect(typeof result.loadAccessToken).toBe('function');
    expect(typeof result.stopTokenAutoRefresh).toBe('function');
    expect(result.isTokenRefreshing).toBe(false);
  });

  it('loadAccessToken should call setState', () => {
    const result = tokenRefreshService();
    result.loadAccessToken();
    expect(zustandMock.useAuthStore.setState).toHaveBeenCalled();
  });
});

describe('loginFormService', () => {
  it('should return all required fields', () => {
    const result = loginFormService({ setAuthState: jest.fn(), authState: {} });
    expect(result.formData).toEqual({ email: '', password: '' });
    expect(typeof result.handleLoginForm).toBe('function');
    expect(typeof result.handleFormChange).toBe('function');
    expect(typeof result.handleSignupBtn).toBe('function');
  });

  it('handleSignupBtn should call setAuthState', () => {
    const setAuthState = jest.fn();
    const result = loginFormService({ setAuthState, authState: {} });
    result.handleSignupBtn();
    expect(setAuthState).toHaveBeenCalled();
  });

  it('handleLoginForm should call authenticate and setState', async () => {
    const result = loginFormService({ setAuthState: jest.fn(), authState: {} });
    await result.handleLoginForm({ preventDefault: jest.fn() });
    expect(zustandMock.useAuthStore.setState).toHaveBeenCalled();
  });
});

describe('signupFormService', () => {
  it('should return all required fields', () => {
    const result = signupFormService(jest.fn(), {});
    expect(result.formData.username).toBe('');
    expect(typeof result.handleSubmit).toBe('function');
    expect(typeof result.handleChange).toBe('function');
    expect(typeof result.handleLoginClick).toBe('function');
  });

  it('handleLoginClick should call setAuthState', () => {
    const setAuthState = jest.fn();
    const result = signupFormService(setAuthState, {});
    result.handleLoginClick();
    expect(setAuthState).toHaveBeenCalled();
  });
});

describe('activationFormService', () => {
  it('should return all required fields', () => {
    const result = activationFormService({ setAuthState: jest.fn(), authState: { formData: { email: 'a@b.com' } } });
    expect(result.formData.activationCode).toBe('');
    expect(typeof result.handleSubmit).toBe('function');
    expect(typeof result.handleChange).toBe('function');
    expect(typeof result.handleResendCode).toBe('function');
  });

  it('handleResendCode should call fetchResendCode', () => {
    const result = activationFormService({ setAuthState: jest.fn(), authState: { formData: { email: 'a@b.com' } } });
    result.handleResendCode();
    expect(authRequestsMock.fetchResendCode).toHaveBeenCalledWith('a@b.com');
  });
});

describe('jwtAuthService', () => {
  it('should combine tokenRefresh and auth actions', () => {
    const result = jwtAuthService();
    expect(typeof result.loadAccessToken).toBe('function');
    expect(typeof result.stopTokenAutoRefresh).toBe('function');
    expect(result.authenticate).toBe(authenticate);
    expect(result.signup).toBe(signup);
    expect(result.activate).toBe(activate);
    expect(result.signout).toBe(signout);
  });
});

describe('EventBus auth lifecycle broadcasts', () => {
  it('handleLoginForm emits AUTH_LOGIN_STARTED then USER_LOGIN on success', async () => {
    const started = [];
    const loggedIn = [];
    const unsub1 = on(EVENT.AUTH_LOGIN_STARTED, (e) => started.push(e.detail));
    const unsub2 = on(EVENT.USER_LOGIN, (e) => loggedIn.push(e.detail));

    const result = loginFormService({ setAuthState: jest.fn(), authState: {} });
    await result.handleLoginForm({ preventDefault: jest.fn() });

    expect(started.length).toBe(1);
    expect(loggedIn.length).toBe(1);
    expect(loggedIn[0].user).toEqual({ data: 'token-data' });

    unsub1();
    unsub2();
  });

  it('handleLoginForm emits AUTH_LOGIN_FAILED on failure', async () => {
    authRequestsMock.fetchLogin.mockRejectedValueOnce(new Error('bad credentials'));
    const failed = [];
    const unsub = on(EVENT.AUTH_LOGIN_FAILED, (e) => failed.push(e.detail));

    const result = loginFormService({ setAuthState: jest.fn(), authState: {} });
    await result.handleLoginForm({ preventDefault: jest.fn() });

    expect(failed.length).toBe(1);
    expect(failed[0].error).toBeDefined();

    unsub();
  });

  it('signout emits USER_LOGOUT', async () => {
    const loggedOut = [];
    const unsub = on(EVENT.USER_LOGOUT, (e) => loggedOut.push(e.detail));

    await signout();

    expect(loggedOut.length).toBe(1);

    unsub();
  });
});
