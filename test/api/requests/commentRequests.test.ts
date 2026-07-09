jest.mock('@/api/requests/fetchApiUtils');

import {
    fetchCreateComment,
    fetchDeleteComment,
    fetchCommentsByPostId,
    fetchLatestComment,
} from '@/api/requests/commentRequests';
import { getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

const mockGetWrappedApiResponse = getWrappedApiResponse as jest.Mock;

describe('commentRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockGetWrappedApiResponse.mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue({}) });
    });

    it('fetchCreateComment should POST comment', async () => {
        const body = { postId: '1', text: 'nice' };
        await fetchCreateComment(body, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/comments'), 'POST', body, 'token');
    });

    it('fetchDeleteComment should DELETE comment by id', async () => {
        await fetchDeleteComment('42', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/comments/42'), 'DELETE', null, 'token');
    });

    it('fetchCommentsByPostId should GET comments by post id', async () => {
        await fetchCommentsByPostId('post1', 'token', '?page=1');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/comments/post/post1?page=1'), 'GET', null, 'token');
    });

    it('fetchLatestComment should GET latest comment', async () => {
        await fetchLatestComment('user1', 'post1', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/comments/user/user1/post/post1/latest'), 'GET', null, 'token');
    });
});
