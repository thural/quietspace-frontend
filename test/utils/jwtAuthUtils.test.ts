import {afterEach, beforeEach, describe, expect, it, jest} from '@jest/globals';
import type {AuthResponse} from '@/api/schemas/auth.ts';
import type {LoginBody, SignupBody} from '@/types/authTypes.ts';
import {AuthPages} from '@/types/authTypes.ts';
import {
    activateUser,
    authenticateUser,
    createTokenRefreshManager,
    getAccessToken,
    registerUser,
    signoutUser,
    signupUser
} from '@/utils/jwtAuthUtils.ts';

describe('jwtAuthUtils', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    describe('createTokenRefreshManager', () => {
        it('should return stop and start functions', () => {
            const manager = createTokenRefreshManager();
            expect(manager).toHaveProperty('stopTokenAutoRefresh');
            expect(manager).toHaveProperty('startTokenAutoRefresh');
            expect(typeof manager.stopTokenAutoRefresh).toBe('function');
            expect(typeof manager.startTokenAutoRefresh).toBe('function');
        });

        it('should start periodic token refresh', () => {
            const manager = createTokenRefreshManager();
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockFetchAccessToken = jest.fn().mockResolvedValue({accessToken: 'new-token'});
            const mockGetRefreshToken = jest.fn().mockReturnValue('valid-refresh-token');

            manager.startTokenAutoRefresh({
                onSuccessFn,
                onErrorFn,
                refreshInterval: 60000,
                fetchAccessTokenFn: mockFetchAccessToken,
                getRefreshTokenFn: mockGetRefreshToken
            });

            expect(mockFetchAccessToken).toHaveBeenCalledTimes(1);
            expect(jest.getTimerCount()).toBe(1);
        });

        it('should stop periodic token refresh', () => {
            const manager = createTokenRefreshManager();
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockFetchAccessToken = jest.fn().mockResolvedValue({accessToken: 'new-token'});
            const mockGetRefreshToken = jest.fn().mockReturnValue('valid-refresh-token');

            manager.startTokenAutoRefresh({
                onSuccessFn,
                onErrorFn,
                refreshInterval: 60000,
                fetchAccessTokenFn: mockFetchAccessToken,
                getRefreshTokenFn: mockGetRefreshToken
            });
            expect(jest.getTimerCount()).toBe(1);

            manager.stopTokenAutoRefresh();
            expect(jest.getTimerCount()).toBe(0);
        });
    });

    describe('registerUser', () => {
        const formData: SignupBody = {
            email: 'test@example.com', password: 'pass123',
            username: 'testuser', firstname: 'Test', lastname: 'User',
            confirmPassword: 'pass123'
        };

        it('should register user and call onSuccessFn', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockSignupFn = jest.fn().mockResolvedValue({} as Response);

            await registerUser({formData, signupFn: mockSignupFn, onSuccessFn, onErrorFn});

            expect(mockSignupFn).toHaveBeenCalledWith(formData);
            expect(onSuccessFn).toHaveBeenCalledWith(formData);
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn on failure', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockSignupFn = jest.fn().mockRejectedValue(new Error('Email already taken'));

            await registerUser({formData, signupFn: mockSignupFn, onSuccessFn, onErrorFn});

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });

        it('should wrap non-Error rejection in Error', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockSignupFn = jest.fn().mockRejectedValue('string error');

            await registerUser({formData, signupFn: mockSignupFn, onSuccessFn, onErrorFn});

            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
            expect(onErrorFn.mock.calls[0][0].message).toBe('string error');
        });
    });

    describe('authenticateUser', () => {
        const formData: LoginBody = {email: 'test@example.com', password: 'pass123'};
        const authResponse: AuthResponse = {
            id: '1', userId: '1', message: 'success',
            accessToken: 'access-token', refreshToken: 'refresh-token'
        };

        it('should authenticate user and store refresh token', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockLoginFn = jest.fn().mockResolvedValue(authResponse);
            const mockStoreRefreshTokenFn = jest.fn();

            await authenticateUser({
                formData,
                loginFn: mockLoginFn,
                storeRefreshTokenFn: mockStoreRefreshTokenFn,
                onSuccessFn,
                onErrorFn
            });

            expect(mockLoginFn).toHaveBeenCalledWith(formData);
            expect(mockStoreRefreshTokenFn).toHaveBeenCalledWith('refresh-token');
            expect(onSuccessFn).toHaveBeenCalledWith(authResponse);
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn on failed login', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockLoginFn = jest.fn().mockRejectedValue(new Error('Invalid credentials'));
            const mockStoreRefreshTokenFn = jest.fn();

            await authenticateUser({
                formData,
                loginFn: mockLoginFn,
                storeRefreshTokenFn: mockStoreRefreshTokenFn,
                onSuccessFn,
                onErrorFn
            });

            expect(mockStoreRefreshTokenFn).not.toHaveBeenCalled();
            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe('getAccessToken', () => {
        it('should fetch access token using stored refresh token', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockGetRefreshToken = jest.fn().mockReturnValue('stored-refresh-token');
            const mockFetchAccessToken = jest.fn().mockResolvedValue({accessToken: 'new-access-token'});

            await getAccessToken({
                getRefreshTokenFn: mockGetRefreshToken,
                fetchAccessTokenFn: mockFetchAccessToken,
                onSuccessFn,
                onErrorFn
            });

            expect(mockGetRefreshToken).toHaveBeenCalled();
            expect(mockFetchAccessToken).toHaveBeenCalledWith('stored-refresh-token');
            expect(onSuccessFn).toHaveBeenCalledWith({accessToken: 'new-access-token'});
        });

        it('should call onErrorFn when no refresh token available', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockGetRefreshToken = jest.fn().mockImplementation(() => {
                throw new Error('No refresh token available');
            });
            const mockFetchAccessToken = jest.fn();

            await getAccessToken({
                getRefreshTokenFn: mockGetRefreshToken,
                fetchAccessTokenFn: mockFetchAccessToken,
                onSuccessFn,
                onErrorFn
            });

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe('signoutUser', () => {
        it('should sign out and clear tokens on success', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockGetRefreshToken = jest.fn().mockReturnValue('stored-refresh-token');
            const mockLogoutFn = jest.fn().mockResolvedValue({} as Response);
            const mockClearAuthTokensFn = jest.fn();

            await signoutUser({
                getRefreshTokenFn: mockGetRefreshToken,
                logoutFn: mockLogoutFn,
                clearAuthTokensFn: mockClearAuthTokensFn,
                onSuccessFn,
                onErrorFn
            });

            expect(mockLogoutFn).toHaveBeenCalledWith('stored-refresh-token');
            expect(mockClearAuthTokensFn).toHaveBeenCalled();
            expect(onSuccessFn).toHaveBeenCalled();
        });

        it('should clear tokens locally even on server error', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockGetRefreshToken = jest.fn().mockReturnValue('stored-refresh-token');
            const mockLogoutFn = jest.fn().mockRejectedValue(new Error('Server error'));
            const mockClearAuthTokensFn = jest.fn();

            await signoutUser({
                getRefreshTokenFn: mockGetRefreshToken,
                logoutFn: mockLogoutFn,
                clearAuthTokensFn: mockClearAuthTokensFn,
                onSuccessFn,
                onErrorFn
            });

            expect(mockClearAuthTokensFn).toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalled();
        });
    });

    describe('signupUser', () => {
        const formData: SignupBody = {
            email: 'test@example.com', password: 'pass123',
            username: 'testuser', firstname: 'Test', lastname: 'User',
            confirmPassword: 'pass123'
        };

        it('should sign up user successfully', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockSignupFn = jest.fn().mockResolvedValue({} as Response);

            await signupUser({formData, signupFn: mockSignupFn, onSuccessFn, onErrorFn});

            expect(mockSignupFn).toHaveBeenCalledWith(formData);
            expect(onSuccessFn).toHaveBeenCalled();
        });

        it('should call onErrorFn on signup failure', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockSignupFn = jest.fn().mockRejectedValue(new Error('Signup failed'));

            await signupUser({formData, signupFn: mockSignupFn, onSuccessFn, onErrorFn});

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe('activateUser', () => {
        it('should activate user successfully', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockActivateFn = jest.fn().mockResolvedValue({} as Response);

            await activateUser({
                code: 'activation-code-123',
                activateFn: mockActivateFn,
                onSuccessFn,
                onErrorFn
            });

            expect(mockActivateFn).toHaveBeenCalledWith('activation-code-123');
            expect(onSuccessFn).toHaveBeenCalled();
        });

        it('should call onErrorFn on activation failure', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const mockActivateFn = jest.fn().mockRejectedValue(new Error('Invalid code'));

            await activateUser({
                code: 'bad-code',
                activateFn: mockActivateFn,
                onSuccessFn,
                onErrorFn
            });

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });
});
