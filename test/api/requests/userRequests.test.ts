jest.mock('@/api/requests/fetchApiUtils');

import {
    fetchUser,
    fetchUserById,
    fetchUsersByQuery,
    fetchFollowUser,
    fetchUnfollowUser,
    fetchFollowers,
    fetchFollowings,
    fetchSaveSettings,
    fetchRemoveFollower,
    fetchBlockUserById,
    fetchUploadPhoto,
} from '@/api/requests/userRequests';
import { getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

const mockGetWrappedApiResponse = getWrappedApiResponse as jest.Mock;

describe('userRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockGetWrappedApiResponse.mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue({}) });
    });

    it('fetchUser should GET current user', async () => {
        await fetchUser('token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/me'), 'GET', null, 'token');
    });

    it('fetchUserById should GET user by id', async () => {
        await fetchUserById('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/123'), 'GET', null, 'token');
    });

    it('fetchUsersByQuery should search users', async () => {
        await fetchUsersByQuery('alice', 'token', '?page=1');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/search?username=alice?page=1'), 'GET', null, 'token');
    });

    it('fetchFollowUser should POST follow', async () => {
        await fetchFollowUser('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/123/follow'), 'POST', null, 'token');
    });

    it('fetchUnfollowUser should DELETE follow', async () => {
        await fetchUnfollowUser('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/123/follow'), 'DELETE', null, 'token');
    });

    it('fetchFollowers should GET followers', async () => {
        await fetchFollowers('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/123/followers'), 'GET', null, 'token');
    });

    it('fetchFollowings should GET followings', async () => {
        await fetchFollowings('123', 'token', '?cursor=10');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/123/following?cursor=10'), 'GET', null, 'token');
    });

    it('fetchSaveSettings should PUT settings', async () => {
        const settings = { bio: 'hello', isPrivateAccount: false };
        await fetchSaveSettings(settings, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/me/settings'), 'PUT', settings, 'token');
    });

    it('fetchRemoveFollower should DELETE follower', async () => {
        await fetchRemoveFollower('user1', 'follower1', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/user1/followers/follower1'), 'DELETE', null, 'token');
    });

    it('fetchBlockUserById should POST block', async () => {
        await fetchBlockUserById('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/users/me/block/123'), 'POST', null, 'token');
    });

    it('fetchUploadPhoto should POST photo with FormData', async () => {
        const formData = new FormData();
        await fetchUploadPhoto(formData, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/photos/profile'), 'POST', formData, 'token', null);
    });
});
