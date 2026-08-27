import {fetchLogin} from '@/api/requests/authRequests.ts';
import apiClient from '@/api/client.ts';

jest.mock('@/api/client', () => ({
    post: jest.fn(),
}));

describe('authRequests', () => {
    it('should call apiClient.post for login', async () => {
        const body = { username: 'user', password: 'password' };
        const mockResponse = { token: 'fake-token' };
        (apiClient.post as jest.Mock).mockResolvedValue(mockResponse);

        const result = await fetchLogin(body as any);
        expect(apiClient.post).toHaveBeenCalledWith('/login', body); // Assuming LOGIN_URL is '/login' or similar
        expect(result).toEqual(mockResponse);
    });
});
