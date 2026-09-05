import { jest } from '@jest/globals';

let fetchSignup, fetchLogin, fetchLogout, fetchAccessToken, fetchActivation, fetchResendCode, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { post: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/authRequests');
    fetchSignup = mod.fetchSignup;
    fetchLogin = mod.fetchLogin;
    fetchLogout = mod.fetchLogout;
    fetchAccessToken = mod.fetchAccessToken;
    fetchActivation = mod.fetchActivation;
    fetchResendCode = mod.fetchResendCode;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('authRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchSignup', () => {
        it('calls POST with the registration body', async () => {
            const body = { username: 'newuser', email: 'new@example.com', password: 'pass123' };
            apiClient.post.mockResolvedValue({ id: 'u1' });

            const result = await fetchSignup(body);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/auth/register', body);
            expect(result).toEqual({ id: 'u1' });
        });
    });

    describe('fetchLogin', () => {
        it('calls POST with the credentials body', async () => {
            const body = { username: 'user', password: 'password' };
            const mockResponse = { token: 'fake-token' };
            apiClient.post.mockResolvedValue(mockResponse);

            const result = await fetchLogin(body);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/auth/authenticate', body);
            expect(result).toEqual(mockResponse);
        });
    });

    describe('fetchLogout', () => {
        it('calls POST with the Authorization header containing the token', async () => {
            apiClient.post.mockResolvedValue({});

            const result = await fetchLogout('my-jwt-token');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/auth/signout', {}, {
                headers: { Authorization: 'Bearer my-jwt-token' },
            });
            expect(result).toEqual({});
        });
    });

    describe('fetchAccessToken', () => {
        it('calls POST with the refresh token in the Authorization header', async () => {
            apiClient.post.mockResolvedValue({ accessToken: 'new-token' });

            const result = await fetchAccessToken('refresh-token');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/auth/refresh-token', {}, {
                headers: { Authorization: 'Bearer refresh-token' },
            });
            expect(result).toEqual({ accessToken: 'new-token' });
        });
    });

    describe('fetchActivation', () => {
        it('calls POST with the activation code as a query param', async () => {
            apiClient.post.mockResolvedValue({ activated: true });

            const result = await fetchActivation('abc123');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/auth/activate-account', null, {
                params: { token: 'abc123' },
            });
            expect(result).toEqual({ activated: true });
        });
    });

    describe('fetchResendCode', () => {
        it('calls POST with the email as a query param', async () => {
            apiClient.post.mockResolvedValue({ sent: true });

            const result = await fetchResendCode('user@example.com');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/auth/resend-code', null, {
                params: { email: 'user@example.com' },
            });
            expect(result).toEqual({ sent: true });
        });
    });
});
