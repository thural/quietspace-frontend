import {jest} from '@jest/globals';

let fetchLogin: any;
let apiClient: any;

beforeAll(async () => {
    await jest.unstable_mockModule('@/api/client', () => ({
        __esModule: true,
        default: { post: jest.fn() },
    }));

    const authMod = await import('@/api/requests/authRequests');
    const clientMod = await import('@/api/client');
    fetchLogin = authMod.fetchLogin;
    apiClient = clientMod.default;
});

describe('authRequests', () => {
    it('should call apiClient.post for login', async () => {
        const body = { username: 'user', password: 'password' };
        const mockResponse = { token: 'fake-token' };
        (apiClient.post as jest.Mock).mockResolvedValue(mockResponse);

        const result = await fetchLogin(body);
        expect(apiClient.post).toHaveBeenCalledWith('/api/v1/auth/authenticate', body);
        expect(result).toEqual(mockResponse);
    });
});
