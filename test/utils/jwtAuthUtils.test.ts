jest.mock('@/api/requests/authRequests');
jest.mock('@/utils/authStoreUtils');

import {
    createTokenRefreshManager,
    registerUser,
    authenticateUser,
    getAccessToken,
    signoutUser,
    signupUser,
    activateUser,
} from '@/utils/jwtAuthUtils';
import {
    fetchSignup,
    fetchLogin,
    fetchLogout,
    fetchAccessToken,
    fetchActivation,
} from '@/api/requests/authRequests';
import {
    getRefreshToken,
    setRefreshToken,
    clearAuthTokens,
} from '@/utils/authStoreUtils';
import { AuthPages } from '@/types/authTypes';

const mockFetchSignup = fetchSignup as jest.Mock;
const mockFetchLogin = fetchLogin as jest.Mock;
const mockFetchLogout = fetchLogout as jest.Mock;
const mockFetchAccessToken = fetchAccessToken as jest.Mock;
const mockFetchActivation = fetchActivation as jest.Mock;
const mockGetRefreshToken = getRefreshToken as jest.Mock;
const mockSetRefreshToken = setRefreshToken as jest.Mock;
const mockClearAuthTokens = clearAuthTokens as jest.Mock;

describe('jwtAuthUtils', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    describe('createTokenRefreshManager', () => {
        it('should return stopTokenAutoRefresh and startTokenAutoRefresh', () => {
            const mgr = createTokenRefreshManager();
            expect(mgr.stopTokenAutoRefresh).toBeDefined();
            expect(mgr.startTokenAutoRefresh).toBeDefined();
        });

        it('should stop token auto refresh', () => {
            const mgr = createTokenRefreshManager();
            mgr.startTokenAutoRefresh({ onSuccessFn: jest.fn(), onErrorFn: jest.fn() });
            expect(jest.getTimerCount()).toBe(1);
            mgr.stopTokenAutoRefresh();
            expect(jest.getTimerCount()).toBe(0);
        });

        it('should start token auto refresh with interval', () => {
            mockGetRefreshToken.mockReturnValue('refresh-token');
            mockFetchAccessToken.mockResolvedValue({ accessToken: 'at' });
            const mgr = createTokenRefreshManager();
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            mgr.startTokenAutoRefresh({ onSuccessFn, onErrorFn, refreshInterval: 1000 });
            expect(mockFetchAccessToken).toHaveBeenCalledTimes(1);
            jest.advanceTimersByTime(1000);
            expect(mockFetchAccessToken).toHaveBeenCalledTimes(2);
        });

        it('should stop existing interval before starting new one', () => {
            const mgr = createTokenRefreshManager();
            mgr.startTokenAutoRefresh({ onSuccessFn: jest.fn(), onErrorFn: jest.fn(), refreshInterval: 1000 });
            expect(jest.getTimerCount()).toBe(1);
            mgr.startTokenAutoRefresh({ onSuccessFn: jest.fn(), onErrorFn: jest.fn(), refreshInterval: 2000 });
            expect(jest.getTimerCount()).toBe(1);
        });
    });

    describe('registerUser', () => {
        it('should call fetchSignup and setAuthState on success', async () => {
            mockFetchSignup.mockResolvedValue({ ok: true });
            const setAuthState = jest.fn();
            const onErrorFn = jest.fn();
            const formData = { username: 'test', email: 'test@test.com', password: 'pw', firstname: 'a', lastname: 'b', confirmPassword: 'pw' };

            await registerUser({ setAuthState, formData, onErrorFn });

            expect(mockFetchSignup).toHaveBeenCalledWith(formData);
            expect(setAuthState).toHaveBeenCalledWith({ page: AuthPages.ACTIVATION, formData });
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn on failure', async () => {
            const error = new Error('Signup failed');
            mockFetchSignup.mockRejectedValue(error);
            const setAuthState = jest.fn();
            const onErrorFn = jest.fn();
            const formData = { username: 'test', email: 'test@test.com', password: 'pw', firstname: 'a', lastname: 'b', confirmPassword: 'pw' };

            await registerUser({ setAuthState, formData, onErrorFn });

            expect(onErrorFn).toHaveBeenCalledWith(error);
            expect(setAuthState).not.toHaveBeenCalled();
        });
    });

    describe('authenticateUser', () => {
        it('should call fetchLogin and setRefreshToken on success', async () => {
            const loginData = { accessToken: 'at', refreshToken: 'rt' };
            mockFetchLogin.mockResolvedValue(loginData);
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();
            const formData = { username: 'test', password: 'pw' };

            await authenticateUser({ formData, onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockFetchLogin).toHaveBeenCalledWith(formData);
            expect(mockSetRefreshToken).toHaveBeenCalledWith('rt');
            expect(onSuccessFn).toHaveBeenCalledWith(loginData);
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should not setRefreshToken if refreshToken is missing', async () => {
            mockFetchLogin.mockResolvedValue({ accessToken: 'at' });
            const onSuccessFn = jest.fn();

            await authenticateUser({ formData: { username: 'test', password: 'pw' }, onSuccessFn, onErrorFn: jest.fn(), onLoadFn: jest.fn() });

            expect(mockSetRefreshToken).not.toHaveBeenCalled();
            expect(onSuccessFn).toHaveBeenCalled();
        });

        it('should call onErrorFn on failure', async () => {
            const error = new Error('Login failed');
            mockFetchLogin.mockRejectedValue(error);
            const onErrorFn = jest.fn();

            await authenticateUser({ formData: { username: 'test', password: 'pw' }, onSuccessFn: jest.fn(), onErrorFn, onLoadFn: jest.fn() });

            expect(onErrorFn).toHaveBeenCalledWith(error);
        });
    });

    describe('signupUser', () => {
        it('should call fetchSignup and onSuccessFn on success', async () => {
            mockFetchSignup.mockResolvedValue({ ok: true });
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();
            const formData = { username: 'test', email: 'test@test.com', password: 'pw', firstname: 'a', lastname: 'b', confirmPassword: 'pw' };

            await signupUser({ formData, onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockFetchSignup).toHaveBeenCalledWith(formData);
            expect(onSuccessFn).toHaveBeenCalled();
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn on failure', async () => {
            mockFetchSignup.mockRejectedValue(new Error('fail'));
            const onErrorFn = jest.fn();

            await signupUser({ formData: {} as any, onSuccessFn: jest.fn(), onErrorFn, onLoadFn: jest.fn() });

            expect(onErrorFn).toHaveBeenCalled();
        });
    });

    describe('activateUser', () => {
        it('should call fetchActivation and onSuccessFn on success', async () => {
            mockFetchActivation.mockResolvedValue({ ok: true });
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            await activateUser({ code: 'abc123', onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockFetchActivation).toHaveBeenCalledWith('abc123');
            expect(onSuccessFn).toHaveBeenCalled();
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn on failure', async () => {
            mockFetchActivation.mockRejectedValue(new Error('bad code'));
            const onErrorFn = jest.fn();

            await activateUser({ code: 'bad', onSuccessFn: jest.fn(), onErrorFn, onLoadFn: jest.fn() });

            expect(onErrorFn).toHaveBeenCalledWith(new Error('bad code'));
        });
    });

    describe('getAccessToken', () => {
        it('should fetch access token and call onSuccessFn on success', async () => {
            mockGetRefreshToken.mockReturnValue('refresh-token');
            const tokenData = { accessToken: 'new-at' };
            mockFetchAccessToken.mockResolvedValue(tokenData);
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();

            await getAccessToken({ onSuccessFn, onErrorFn });

            expect(mockGetRefreshToken).toHaveBeenCalled();
            expect(mockFetchAccessToken).toHaveBeenCalledWith('refresh-token');
            expect(onSuccessFn).toHaveBeenCalledWith(tokenData);
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn when no refresh token', async () => {
            mockGetRefreshToken.mockReturnValue(null);
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();

            await getAccessToken({ onSuccessFn, onErrorFn });

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(new Error('No refresh token available'));
        });

        it('should call onErrorFn when fetch fails', async () => {
            mockGetRefreshToken.mockReturnValue('refresh-token');
            mockFetchAccessToken.mockRejectedValue(new Error('network error'));
            const onErrorFn = jest.fn();

            await getAccessToken({ onSuccessFn: jest.fn(), onErrorFn });

            expect(onErrorFn).toHaveBeenCalledWith(new Error('network error'));
        });
    });

    describe('signoutUser', () => {
        it('should call fetchLogout, clear tokens, and onSuccessFn on success', async () => {
            mockGetRefreshToken.mockReturnValue('refresh-token');
            mockFetchLogout.mockResolvedValue({ ok: true });
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            await signoutUser({ onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockGetRefreshToken).toHaveBeenCalled();
            expect(mockFetchLogout).toHaveBeenCalledWith('refresh-token');
            expect(mockClearAuthTokens).toHaveBeenCalled();
            expect(onSuccessFn).toHaveBeenCalledWith({ ok: true });
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should clear tokens and call onErrorFn on failure', async () => {
            mockGetRefreshToken.mockReturnValue('refresh-token');
            mockFetchLogout.mockRejectedValue(new Error('server error'));
            const onErrorFn = jest.fn();
            const onSuccessFn = jest.fn();

            await signoutUser({ onSuccessFn, onErrorFn, onLoadFn: jest.fn() });

            expect(mockClearAuthTokens).toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalled();
            expect(onSuccessFn).not.toHaveBeenCalled();
        });
    });
});
