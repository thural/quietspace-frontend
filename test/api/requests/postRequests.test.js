import { jest } from '@jest/globals';

let fetchPosts, fetchPostById, fetchSavedPostsByUser, fetchPostsByUserId, fetchPostQuery, fetchCreateRepost, fetchCreatePost, fetchRepliedPostsByUserId, fetchEditPost, fetchDeletePost, fetchReaction, fetchVotePoll, fetchSavePost, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { get: jest.fn(), post: jest.fn(), put: jest.fn(), patch: jest.fn(), delete: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/postRequests');
    fetchPosts = mod.fetchPosts;
    fetchPostById = mod.fetchPostById;
    fetchSavedPostsByUser = mod.fetchSavedPostsByUser;
    fetchPostsByUserId = mod.fetchPostsByUserId;
    fetchPostQuery = mod.fetchPostQuery;
    fetchCreateRepost = mod.fetchCreateRepost;
    fetchCreatePost = mod.fetchCreatePost;
    fetchRepliedPostsByUserId = mod.fetchRepliedPostsByUserId;
    fetchEditPost = mod.fetchEditPost;
    fetchDeletePost = mod.fetchDeletePost;
    fetchReaction = mod.fetchReaction;
    fetchVotePoll = mod.fetchVotePoll;
    fetchSavePost = mod.fetchSavePost;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('postRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchPosts', () => {
        it('calls GET on the posts URL and returns the response', async () => {
            const mockResponse = { content: [] };
            apiClient.get.mockResolvedValue(mockResponse);

            const result = await fetchPosts();

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/posts');
            expect(result).toBe(mockResponse);
        });

        it('appends page params when provided', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchPosts('?page=2');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/posts?page=2');
        });
    });

    describe('fetchPostById', () => {
        it('calls GET with the post ID in the path', async () => {
            apiClient.get.mockResolvedValue({ id: 'p1' });

            const result = await fetchPostById('p1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/posts/p1');
            expect(result).toEqual({ id: 'p1' });
        });
    });

    describe('fetchSavedPostsByUser', () => {
        it('calls GET on the saved endpoint with optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchSavedPostsByUser('?page=0');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/posts/saved?page=0');
        });
    });

    describe('fetchPostsByUserId', () => {
        it('calls GET with the user ID and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchPostsByUserId('u1', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/posts/user/u1?page=1');
        });
    });

    describe('fetchPostQuery', () => {
        it('calls GET with the query text and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchPostQuery('hello', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/posts/search?query=hello?page=1');
        });
    });

    describe('fetchCreateRepost', () => {
        it('calls POST to the repost endpoint with the body', async () => {
            const body = { postId: 'p1', text: 'check this out' };
            apiClient.post.mockResolvedValue(body);

            const result = await fetchCreateRepost(body);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/posts/repost', body);
            expect(result).toBe(body);
        });
    });

    describe('fetchCreatePost', () => {
        it('converts a plain object into FormData before posting', async () => {
            const postBody = { text: 'hello world', poll: null };
            apiClient.post.mockResolvedValue({ id: 'p1' });

            const result = await fetchCreatePost(postBody);

            expect(apiClient.post).toHaveBeenCalledTimes(1);
            const [url, formData] = apiClient.post.mock.calls[0];
            expect(url).toBe('/api/v1/posts');
            expect(formData).toBeInstanceOf(FormData);
            expect(result).toEqual({ id: 'p1' });
        });

        it('passes FormData through unchanged', async () => {
            const formData = new FormData();
            formData.append('post', new Blob([JSON.stringify({ text: 'hi' })], { type: 'application/json' }));
            apiClient.post.mockResolvedValue({ id: 'p1' });

            await fetchCreatePost(formData);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/posts', formData);
        });
    });

    describe('fetchRepliedPostsByUserId', () => {
        it('calls GET on the commented endpoint with optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchRepliedPostsByUserId('u1', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/posts/user/u1/commented?page=1');
        });
    });

    describe('fetchEditPost', () => {
        it('calls PUT with the body and post ID', async () => {
            const body = { text: 'updated text' };
            apiClient.put.mockResolvedValue(body);

            const result = await fetchEditPost(body, 'p1');

            expect(apiClient.put).toHaveBeenCalledWith('/api/v1/posts/p1', body);
            expect(result).toBe(body);
        });
    });

    describe('fetchDeletePost', () => {
        it('calls DELETE with the post ID', async () => {
            apiClient.delete.mockResolvedValue({});

            const result = await fetchDeletePost('p1');

            expect(apiClient.delete).toHaveBeenCalledWith('/api/v1/posts/p1');
            expect(result).toEqual({});
        });
    });

    describe('fetchReaction', () => {
        it('calls POST to the toggle-reaction endpoint with the reaction body', async () => {
            const reaction = { postId: 'p1', type: 'LIKE' };
            apiClient.post.mockResolvedValue({ reactionId: 'r1' });

            const result = await fetchReaction(reaction);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/reactions/toggle-reaction', reaction);
            expect(result).toEqual({ reactionId: 'r1' });
        });
    });

    describe('fetchVotePoll', () => {
        it('calls POST to the vote-poll endpoint with the vote body', async () => {
            const vote = { postId: 'p1', optionId: 'opt1' };
            apiClient.post.mockResolvedValue({ pollUpdated: true });

            const result = await fetchVotePoll(vote);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/posts/vote-poll', vote);
            expect(result).toEqual({ pollUpdated: true });
        });
    });

    describe('fetchSavePost', () => {
        it('calls PATCH with the post ID in the path', async () => {
            apiClient.patch.mockResolvedValue({ saved: true });

            const result = await fetchSavePost('p1');

            expect(apiClient.patch).toHaveBeenCalledWith('/api/v1/posts/saved/p1');
            expect(result).toEqual({ saved: true });
        });
    });
});
