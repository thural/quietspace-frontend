jest.mock('@/api/requests/fetchApiUtils');

import {
    fetchSignup,
    fetchLogin,
    fetchLogout,
    fetchAccessToken,
    fetchActivation,
    fetchResendCode,
} from '@/api/requests/authRequests';
import { getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

const mockGetWrappedApiResponse = getWrappedApiResponse as jest.Mock;

describe('authRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchSignup', () => {
        it('should POST to signup URL with body and no token', async () => {
            mockGetWrappedApiResponse.mockResolvedValue({ ok: true });
            const body = { username: 'test', email: 'a@b.com', password: 'pw', firstname: 'a', lastname: 'b', confirmPassword: 'pw' };

            await fetchSignup(body);

            expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(
                expect.stringContaining('/auth/register'),
                'POST',
                body,
                null
            );
        });
    });

    describe('fetchLogin', () => {
        it('should POST to login URL and return auth response', async () => {
            mockGetWrappedApiResponse.mockResolvedValue({
                json: jest.fn().mockResolvedValue({ access_token: 'at', refresh_token: 'rt' }),
            });

            const result = await fetchLogin({ username: 'test', password: 'pw' });

            expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(
                expect.stringContaining('/auth/login'),
                'POST',
                { username: 'test', password: 'pw' },
                null
            );
            expect(result.accessToken).toBe('at');
            expect(result.refreshToken).toBe('rt');
        });
    });

    describe('fetchLogout', () => {
        it('should POST to logout URL with token', async () => {
            mockGetWrappedApiResponse.mockResolvedValue({ ok: true });

            await fetchLogout('my-token');

            expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(
                expect.stringContaining('/auth/logout'),
                'POST',
                null,
                'my-token'
            );
        });
    });

    describe('fetchAccessToken', () => {
        it('should POST to refresh URL with token and return auth response', async () => {
            mockGetWrappedApiResponse.mockResolvedValue({
                json: jest.fn().mockResolvedValue({ access_token: 'new-at', refresh_token: 'new-rt' }),
            });

            const result = await fetchAccessToken('refresh-token');

            expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(
                expect.stringContaining('/auth/refresh'),
                'POST',
                null,
                'refresh-token'
            );
            expect(result.accessToken).toBe('new-at');
            expect(result.refreshToken).toBe('new-rt');
        });
    });

    describe('fetchActivation', () => {
        it('should POST to activate URL with code', async () => {
            mockGetWrappedApiResponse.mockResolvedValue({ ok: true });

            await fetchActivation('code123');

            expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(
                expect.stringContaining('/activate-account'),
                'POST',
                null,
                null
            );
        });
    });

    describe('fetchResendCode', () => {
        it('should POST to resend URL with email', async () => {
            mockGetWrappedApiResponse.mockResolvedValue({ ok: true });

            await fetchResendCode('test@test.com');

            expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(
                expect.stringContaining('/resend-code'),
                'POST',
                null,
                null
            );
        });
    });
});
