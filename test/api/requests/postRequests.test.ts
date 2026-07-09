jest.mock('@/api/requests/fetchApiUtils');

import {
    fetchPosts,
    fetchPostById,
    fetchSavedPostsByUser,
    fetchPostsByUserId,
    fetchPostQuery,
    fetchCreateRepost,
    fetchCreatePost,
    fetchRepliedPostsByUserId,
    fetchEditPost,
    fetchDeletePost,
    fetchReaction,
    fetchVotePoll,
    fetchSavePost,
    fetchUnsavePost,
} from '@/api/requests/postRequests';
import { getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

const mockGetWrappedApiResponse = getWrappedApiResponse as jest.Mock;

describe('postRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockGetWrappedApiResponse.mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue({}) });
    });

    it('fetchPosts should GET posts with token and pageParams', async () => {
        await fetchPosts('token', '?cursor=abc');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts?cursor=abc'), 'GET', null, 'token');
    });

    it('fetchPostById should GET post by id', async () => {
        await fetchPostById('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/123'), 'GET', null, 'token');
    });

    it('fetchSavedPostsByUser should GET saved posts', async () => {
        await fetchSavedPostsByUser('token', '?cursor=xyz');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/saved?cursor=xyz'), 'GET', null, 'token');
    });

    it('fetchPostsByUserId should GET posts by user id', async () => {
        await fetchPostsByUserId('user1', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/user/user1'), 'GET', null, 'token');
    });

    it('fetchPostQuery should search posts', async () => {
        await fetchPostQuery('hello', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/search?query=hello'), 'GET', null, 'token');
    });

    it('fetchCreateRepost should POST repost', async () => {
        const body = { text: 'repost', parentId: '1', userId: '1' };
        await fetchCreateRepost(body, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/repost'), 'POST', body, 'token');
    });

    it('fetchCreatePost should POST new post with null customHeaders', async () => {
        const formData = new FormData();
        await fetchCreatePost(formData, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts'), 'POST', formData, 'token', null);
    });

    it('fetchRepliedPostsByUserId should GET replied posts', async () => {
        await fetchRepliedPostsByUserId('user1', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/commented/user1'), 'GET', null, 'token');
    });

    it('fetchEditPost should PATCH post', async () => {
        const body = { text: 'updated', title: 'title' };
        await fetchEditPost(body, 'token', '123');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/123'), 'PATCH', body, 'token');
    });

    it('fetchDeletePost should DELETE post', async () => {
        await fetchDeletePost('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/123'), 'DELETE', null, 'token');
    });

    it('fetchReaction should POST reaction', async () => {
        const reaction = { contentId: '1', reactionType: 'LIKE', contentType: 'POST' };
        await fetchReaction(reaction, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/reactions'), 'POST', reaction, 'token');
    });

    it('fetchVotePoll should POST vote', async () => {
        const vote = { postId: '1', pollOptionId: '2' };
        await fetchVotePoll(vote, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/vote-poll'), 'POST', vote, 'token');
    });

    it('fetchSavePost should POST save', async () => {
        await fetchSavePost('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/123/save'), 'POST', null, 'token');
    });

    it('fetchUnsavePost should DELETE save', async () => {
        await fetchUnsavePost('123', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/posts/123/save'), 'DELETE', null, 'token');
    });
});
