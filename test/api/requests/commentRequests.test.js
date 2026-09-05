import { jest } from '@jest/globals';

let fetchCreateComment, fetchDeleteComment, fetchCommentsByPostId, fetchLatestComment, fetchCommentById, fetchCommentReplies, fetchCommentsByUserId, fetchUpdateComment, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/commentRequests');
    fetchCreateComment = mod.fetchCreateComment;
    fetchDeleteComment = mod.fetchDeleteComment;
    fetchCommentsByPostId = mod.fetchCommentsByPostId;
    fetchLatestComment = mod.fetchLatestComment;
    fetchCommentById = mod.fetchCommentById;
    fetchCommentReplies = mod.fetchCommentReplies;
    fetchCommentsByUserId = mod.fetchCommentsByUserId;
    fetchUpdateComment = mod.fetchUpdateComment;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('commentRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchCreateComment', () => {
        it('calls POST with the comment body', async () => {
            const body = { postId: 'p1', text: 'nice post' };
            apiClient.post.mockResolvedValue({ id: 'c1', ...body });

            const result = await fetchCreateComment(body);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/comments', body);
            expect(result).toEqual({ id: 'c1', ...body });
        });
    });

    describe('fetchDeleteComment', () => {
        it('calls DELETE with the comment ID', async () => {
            apiClient.delete.mockResolvedValue({});

            const result = await fetchDeleteComment('c1');

            expect(apiClient.delete).toHaveBeenCalledWith('/api/v1/comments/c1');
            expect(result).toEqual({});
        });
    });

    describe('fetchCommentsByPostId', () => {
        it('calls GET with the post ID and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchCommentsByPostId('p1', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/comments/post/p1?page=1');
        });
    });

    describe('fetchLatestComment', () => {
        it('calls GET with the user ID and post ID in the path', async () => {
            apiClient.get.mockResolvedValue({ id: 'c1' });

            const result = await fetchLatestComment('u1', 'p1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/comments/user/u1/post/p1/latest');
            expect(result).toEqual({ id: 'c1' });
        });
    });

    describe('fetchCommentById', () => {
        it('calls GET with the comment ID in the path', async () => {
            apiClient.get.mockResolvedValue({ id: 'c1' });

            const result = await fetchCommentById('c1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/comments/c1');
            expect(result).toEqual({ id: 'c1' });
        });
    });

    describe('fetchCommentReplies', () => {
        it('calls GET with the comment ID and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchCommentReplies('c1', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/comments/c1/replies?page=1');
        });
    });

    describe('fetchCommentsByUserId', () => {
        it('calls GET with the user ID and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchCommentsByUserId('u1', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/comments/user/u1?page=1');
        });
    });

    describe('fetchUpdateComment', () => {
        it('calls PUT with the comment ID and body', async () => {
            const body = { text: 'edited text' };
            apiClient.put.mockResolvedValue({ id: 'c1', ...body });

            const result = await fetchUpdateComment('c1', body);

            expect(apiClient.put).toHaveBeenCalledWith('/api/v1/comments/c1', body);
            expect(result).toEqual({ id: 'c1', ...body });
        });
    });
});
