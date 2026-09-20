import {
    clearAccessToken,
    clearAuthTokens,
    clearRefreshToken,
    getRefreshToken,
    setRefreshToken
} from '@/modules/auth/store';

describe('authStoreUtils', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    describe('getRefreshToken', () => {
        it('should throw an error since refresh token is in HttpOnly cookie', () => {
            expect(() => getRefreshToken()).toThrow('HttpOnly cookie');
        });
    });

    describe('setRefreshToken', () => {
        it('should be a no-op (handled by server via Set-Cookie)', () => {
            const token = 'mock-refresh-token';
            setRefreshToken(token);
            // No-op with HttpOnly cookies
            expect(localStorage.getItem('refreshToken')).toBeNull();
        });
    });

    describe('clearRefreshToken', () => {
        it('should be a no-op (handled by server)', () => {
            localStorage.setItem('refreshToken', 'mock-refresh-token');
            clearRefreshToken();
            // No-op with HttpOnly cookies
        });
    });

    describe('clearAccessToken', () => {
        it('should be a no-op (handled by server)', () => {
            localStorage.setItem('accessToken', 'mock-access-token');
            clearAccessToken();
            // No-op with HttpOnly cookies
        });
    });

    describe('clearAuthTokens', () => {
        it('should be a no-op (handled by server)', () => {
            localStorage.setItem('refreshToken', 'mock-refresh-token');
            localStorage.setItem('accessToken', 'mock-access-token');
            clearAuthTokens();
            // No-op with HttpOnly cookies
        });
    });
});