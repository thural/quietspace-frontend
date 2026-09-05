import { jest } from '@jest/globals';

let fetchUser, fetchUserById, fetchUsersByQuery, fetchToggleFollow, fetchFollowers, fetchFollowings, fetchSaveSettings, fetchRemoveFollower, fetchBlockUserById, fetchUploadPhoto, fetchGetPhotoByUserId, fetchDeletePhotoByUserId, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { get: jest.fn(), post: jest.fn(), patch: jest.fn(), delete: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/userRequests');
    fetchUser = mod.fetchUser;
    fetchUserById = mod.fetchUserById;
    fetchUsersByQuery = mod.fetchUsersByQuery;
    fetchToggleFollow = mod.fetchToggleFollow;
    fetchFollowers = mod.fetchFollowers;
    fetchFollowings = mod.fetchFollowings;
    fetchSaveSettings = mod.fetchSaveSettings;
    fetchRemoveFollower = mod.fetchRemoveFollower;
    fetchBlockUserById = mod.fetchBlockUserById;
    fetchUploadPhoto = mod.fetchUploadPhoto;
    fetchGetPhotoByUserId = mod.fetchGetPhotoByUserId;
    fetchDeletePhotoByUserId = mod.fetchDeletePhotoByUserId;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('userRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchUser', () => {
        it('calls GET on the profile URL and returns the response', async () => {
            const mockResponse = { id: 'u1', username: 'alice' };
            apiClient.get.mockResolvedValue(mockResponse);

            const result = await fetchUser();

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/users/profile');
            expect(result).toBe(mockResponse);
        });
    });

    describe('fetchUserById', () => {
        it('calls GET with the user ID in the path', async () => {
            const mockResponse = { id: 'u2' };
            apiClient.get.mockResolvedValue(mockResponse);

            const result = await fetchUserById('u2');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/users/u2');
            expect(result).toBe(mockResponse);
        });
    });

    describe('fetchUsersByQuery', () => {
        it('calls GET with the search query and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchUsersByQuery('alice', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/users/search?username=alice?page=1');
        });

        it('appends an empty string when no page params are provided', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchUsersByQuery('alice');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/users/search?username=alice');
        });
    });

    describe('fetchToggleFollow', () => {
        it('calls POST to the toggle-follow endpoint with the user ID', async () => {
            apiClient.post.mockResolvedValue({ following: true });

            const result = await fetchToggleFollow('u2');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/users/follow/u2/toggle-follow');
            expect(result).toEqual({ following: true });
        });
    });

    describe('fetchFollowers', () => {
        it('calls GET with the user ID and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchFollowers('u2', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/users/u2/followers?page=1');
        });
    });

    describe('fetchFollowings', () => {
        it('calls GET with the user ID and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchFollowings('u2', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/users/u2/followings?page=1');
        });
    });

    describe('fetchSaveSettings', () => {
        it('calls PATCH with the settings body', async () => {
            const settings = { bio: 'new bio', isPrivateAccount: true };
            apiClient.patch.mockResolvedValue(settings);

            const result = await fetchSaveSettings(settings);

            expect(apiClient.patch).toHaveBeenCalledWith('/api/v1/users/profile/settings', settings);
            expect(result).toBe(settings);
        });
    });

    describe('fetchRemoveFollower', () => {
        it('calls POST to the remove-follower endpoint', async () => {
            apiClient.post.mockResolvedValue({ success: true });

            const result = await fetchRemoveFollower('u2');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/users/followers/remove/u2');
            expect(result).toEqual({ success: true });
        });
    });

    describe('fetchBlockUserById', () => {
        it('calls POST to the block endpoint with the user ID', async () => {
            apiClient.post.mockResolvedValue({ blocked: true });

            const result = await fetchBlockUserById('u2');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/users/profile/block/u2');
            expect(result).toEqual({ blocked: true });
        });
    });

    describe('fetchUploadPhoto', () => {
        it('calls POST with multipart form-data headers', async () => {
            const formData = new FormData();
            formData.append('file', new Blob(['img'], { type: 'image/png' }), 'photo.png');
            apiClient.post.mockResolvedValue('https://cdn.example.com/photo.png');

            const result = await fetchUploadPhoto(formData);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/photos/profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            expect(result).toBe('https://cdn.example.com/photo.png');
        });
    });

    describe('fetchGetPhotoByUserId', () => {
        it('calls GET with the user ID in the path', async () => {
            apiClient.get.mockResolvedValue('https://cdn.example.com/photo.png');

            const result = await fetchGetPhotoByUserId('u2');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/photos/profile/u2');
            expect(result).toBe('https://cdn.example.com/photo.png');
        });
    });

    describe('fetchDeletePhotoByUserId', () => {
        it('calls DELETE with the user ID in the path', async () => {
            apiClient.delete.mockResolvedValue({ success: true });

            const result = await fetchDeletePhotoByUserId('u2');

            expect(apiClient.delete).toHaveBeenCalledWith('/api/v1/photos/profile/u2');
            expect(result).toEqual({ success: true });
        });
    });
});
