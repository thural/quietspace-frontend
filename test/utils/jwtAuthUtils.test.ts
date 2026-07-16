import {
    createTokenRefreshManager,
    registerUser,
    authenticateUser,
    getAccessToken,
    signoutUser,
    signupUser,
    activateUser
} from '@/utils/jwtAuthUtils';
import { AuthResponse } from '@/api/schemas/inferred/auth';
import { AuthPages, SignupBody, LoginBody } from '@/types/authTypes';

const mockFetchLogin = jest.fn();
const mockFetchSignup = jest.fn();
const mockFetchLogout = jest.fn();
const mockFetchAccessToken = jest.fn();
const mockFetchActivation = jest.fn();
const mockGetRefreshToken = jest.fn();
const mockSetRefreshToken = jest.fn();
const mockClearAuthTokens = jest.fn();

jest.mock('@/api/requests/authRequests', () => ({
    fetchLogin: (...args: unknown[]) => mockFetchLogin(...args),
    fetchSignup: (...args: unknown[]) => mockFetchSignup(...args),
    fetchLogout: (...args: unknown[]) => mockFetchLogout(...args),
    fetchAccessToken: (...args: unknown[]) => mockFetchAccessToken(...args),
    fetchActivation: (...args: unknown[]) => mockFetchActivation(...args),
}));

jest.mock('@/utils/authStoreUtils', () => ({
    getRefreshToken: (...args: unknown[]) => mockGetRefreshToken(...args),
    setRefreshToken: (...args: unknown[]) => mockSetRefreshToken(...args),
    clearAuthTokens: (...args: unknown[]) => mockClearAuthTokens(...args),
}));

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

            mockGetRefreshToken.mockReturnValue('valid-refresh-token');
            mockFetchAccessToken.mockResolvedValue({ accessToken: 'new-token' });

            manager.startTokenAutoRefresh({ onSuccessFn, onErrorFn, refreshInterval: 60000 });

            expect(mockFetchAccessToken).toHaveBeenCalledTimes(1);
            expect(jest.getTimerCount()).toBe(1);
        });

        it('should stop periodic token refresh', () => {
            const manager = createTokenRefreshManager();
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();

            mockGetRefreshToken.mockReturnValue('valid-refresh-token');
            mockFetchAccessToken.mockResolvedValue({ accessToken: 'new-token' });

            manager.startTokenAutoRefresh({ onSuccessFn, onErrorFn, refreshInterval: 60000 });
            expect(jest.getTimerCount()).toBe(1);

            manager.stopTokenAutoRefresh();
            expect(jest.getTimerCount()).toBe(0);
        });
    });

    describe('registerUser', () => {
        it('should register user and set auth state to activation', async () => {
            const setAuthState = jest.fn();
            const onErrorFn = jest.fn();
            const formData: SignupBody = {
                email: 'test@example.com', password: 'pass123',
                username: 'testuser', firstname: 'Test', lastname: 'User',
                confirmPassword: 'pass123'
            };

            mockFetchSignup.mockResolvedValue({} as Response);

            await registerUser({ setAuthState, formData, onErrorFn });

            expect(mockFetchSignup).toHaveBeenCalledWith(formData);
            expect(setAuthState).toHaveBeenCalledWith({
                page: AuthPages.ACTIVATION,
                formData
            });
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn on failure', async () => {
            const setAuthState = jest.fn();
            const onErrorFn = jest.fn();
            const formData: SignupBody = {
                email: 'test@example.com', password: 'pass123',
                username: 'testuser', firstname: 'Test', lastname: 'User',
                confirmPassword: 'pass123'
            };

            mockFetchSignup.mockRejectedValue(new Error('Email already taken'));

            await registerUser({ setAuthState, formData, onErrorFn });

            expect(setAuthState).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });

        it('should wrap non-Error rejection in Error', async () => {
            const setAuthState = jest.fn();
            const onErrorFn = jest.fn();
            const formData: SignupBody = {
                email: 'test@example.com', password: 'pass123',
                username: 'testuser', firstname: 'Test', lastname: 'User',
                confirmPassword: 'pass123'
            };

            mockFetchSignup.mockRejectedValue('string error');

            await registerUser({ setAuthState, formData, onErrorFn });

            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
            expect(onErrorFn.mock.calls[0][0].message).toBe('string error');
        });
    });

    describe('authenticateUser', () => {
        const formData: LoginBody = { email: 'test@example.com', password: 'pass123' };
        const authResponse: AuthResponse = {
            id: '1', userId: '1', message: 'success',
            accessToken: 'access-token', refreshToken: 'refresh-token'
        };

        it('should authenticate user and store refresh token', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            mockFetchLogin.mockResolvedValue(authResponse);

            await authenticateUser({ formData, onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockFetchLogin).toHaveBeenCalledWith(formData);
            expect(mockSetRefreshToken).toHaveBeenCalledWith('refresh-token');
            expect(onSuccessFn).toHaveBeenCalledWith(authResponse);
            expect(onErrorFn).not.toHaveBeenCalled();
        });

        it('should call onErrorFn on failed login', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            mockFetchLogin.mockRejectedValue(new Error('Invalid credentials'));

            await authenticateUser({ formData, onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockSetRefreshToken).not.toHaveBeenCalled();
            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe('getAccessToken', () => {
        it('should fetch access token using stored refresh token', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();

            mockGetRefreshToken.mockReturnValue('stored-refresh-token');
            mockFetchAccessToken.mockResolvedValue({ accessToken: 'new-access-token' });

            await getAccessToken({ onSuccessFn, onErrorFn });

            expect(mockGetRefreshToken).toHaveBeenCalled();
            expect(mockFetchAccessToken).toHaveBeenCalledWith('stored-refresh-token');
            expect(onSuccessFn).toHaveBeenCalledWith({ accessToken: 'new-access-token' });
        });

        it('should call onErrorFn when no refresh token available', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();

            mockGetRefreshToken.mockImplementation(() => { throw new Error('No refresh token available'); });

            await getAccessToken({ onSuccessFn, onErrorFn });

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe('signoutUser', () => {
        it('should sign out and clear tokens on success', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            mockGetRefreshToken.mockReturnValue('stored-refresh-token');
            mockFetchLogout.mockResolvedValue({} as Response);

            await signoutUser({ onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockFetchLogout).toHaveBeenCalledWith('stored-refresh-token');
            expect(mockClearAuthTokens).toHaveBeenCalled();
            expect(onSuccessFn).toHaveBeenCalled();
        });

        it('should clear tokens locally even on server error', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            mockGetRefreshToken.mockReturnValue('stored-refresh-token');
            mockFetchLogout.mockRejectedValue(new Error('Server error'));

            await signoutUser({ onSuccessFn, onErrorFn, onLoadFn });

            expect(mockClearAuthTokens).toHaveBeenCalled();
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
            const onLoadFn = jest.fn();

            mockFetchSignup.mockResolvedValue({} as Response);

            await signupUser({ formData, onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockFetchSignup).toHaveBeenCalledWith(formData);
            expect(onSuccessFn).toHaveBeenCalled();
        });

        it('should call onErrorFn on signup failure', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            mockFetchSignup.mockRejectedValue(new Error('Signup failed'));

            await signupUser({ formData, onSuccessFn, onErrorFn, onLoadFn });

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe('activateUser', () => {
        it('should activate user successfully', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            mockFetchActivation.mockResolvedValue({} as Response);

            await activateUser({ code: 'activation-code-123', onSuccessFn, onErrorFn, onLoadFn });

            expect(onLoadFn).toHaveBeenCalled();
            expect(mockFetchActivation).toHaveBeenCalledWith('activation-code-123');
            expect(onSuccessFn).toHaveBeenCalled();
        });

        it('should call onErrorFn on activation failure', async () => {
            const onSuccessFn = jest.fn();
            const onErrorFn = jest.fn();
            const onLoadFn = jest.fn();

            mockFetchActivation.mockRejectedValue(new Error('Invalid code'));

            await activateUser({ code: 'bad-code', onSuccessFn, onErrorFn, onLoadFn });

            expect(onSuccessFn).not.toHaveBeenCalled();
            expect(onErrorFn).toHaveBeenCalledWith(expect.any(Error));
        });
    });
});
