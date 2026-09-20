import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { fetchSignup, fetchLogin, fetchLogout, fetchAccessToken, fetchActivation, fetchResendCode } from '@/api/requests/authRequests';
import { NetworkService } from '@/modules/network';

describe('authRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchSignup', () => {
        it('calls POST with the registration body', async () => {
            const body = { username: 'newuser', email: 'new@example.com', password: 'pass123' };
            jest.spyOn(NetworkService, 'post').mockResolvedValue({ id: 'u1' });

            const result = await fetchSignup(body);

            expect(NetworkService.post).toHaveBeenCalledWith('/api/v1/auth/register', body, { credentials: 'include' });
            expect(result).toEqual({ id: 'u1' });
        });
    });

    describe('fetchLogin', () => {
        it('calls POST with the credentials body', async () => {
            const body = { username: 'user', password: 'password' };
            const mockResponse = { token: 'fake-token' };
            jest.spyOn(NetworkService, 'post').mockResolvedValue(mockResponse);

            const result = await fetchLogin(body);

            expect(NetworkService.post).toHaveBeenCalledWith('/api/v1/auth/authenticate', body, { credentials: 'include' });
            expect(result).toEqual(mockResponse);
        });
    });

    describe('fetchLogout', () => {
        it('calls POST without token in Authorization header', async () => {
            jest.spyOn(NetworkService, 'post').mockResolvedValue({});

            const result = await fetchLogout();

            expect(NetworkService.post).toHaveBeenCalledWith('/api/v1/auth/signout', {}, { credentials: 'include' });
            expect(result).toEqual({});
        });
    });

    describe('fetchAccessToken', () => {
        it('calls POST with credentials include', async () => {
            jest.spyOn(NetworkService, 'post').mockResolvedValue({ accessToken: 'new-token' });

            const result = await fetchAccessToken();

            expect(NetworkService.post).toHaveBeenCalledWith('/api/v1/auth/refresh-token', {}, { credentials: 'include' });
            expect(result).toEqual({ accessToken: 'new-token' });
        });
    });

    describe('fetchActivation', () => {
        it('calls POST with the activation code as a query param', async () => {
            jest.spyOn(NetworkService, 'post').mockResolvedValue({ activated: true });

            const result = await fetchActivation('abc123');

            expect(NetworkService.post).toHaveBeenCalledWith('/api/v1/auth/activate-account', null, {
                params: { token: 'abc123' },
                credentials: 'include',
            });
            expect(result).toEqual({ activated: true });
        });
    });

    describe('fetchResendCode', () => {
        it('calls POST with the email as a query param', async () => {
            jest.spyOn(NetworkService, 'post').mockResolvedValue({ sent: true });

            const result = await fetchResendCode('user@example.com');

            expect(NetworkService.post).toHaveBeenCalledWith('/api/v1/auth/resend-code', null, {
                params: { email: 'user@example.com' },
                credentials: 'include',
            });
            expect(result).toEqual({ sent: true });
        });
    });
});