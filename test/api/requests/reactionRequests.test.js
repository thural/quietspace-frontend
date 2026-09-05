import { jest } from '@jest/globals';

let fetchGetReactionsByContent, fetchCountReactions, fetchGetReactionsByUser, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { get: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/reactionRequests');
    fetchGetReactionsByContent = mod.fetchGetReactionsByContent;
    fetchCountReactions = mod.fetchCountReactions;
    fetchGetReactionsByUser = mod.fetchGetReactionsByUser;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('reactionRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchGetReactionsByContent', () => {
        it('calls GET with contentId and contentType as params and optional pageParams', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            const result = await fetchGetReactionsByContent('p1', 'POST', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/reactions/content', {
                params: { contentId: 'p1', contentType: 'POST', pageParams: '?page=1' },
            });
            expect(result).toEqual({ content: [] });
        });

        it('omits pageParams when not provided', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchGetReactionsByContent('p1', 'POST');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/reactions/content', {
                params: { contentId: 'p1', contentType: 'POST' },
            });
        });
    });

    describe('fetchCountReactions', () => {
        it('calls GET with contentId and type as params', async () => {
            apiClient.get.mockResolvedValue(5);

            const result = await fetchCountReactions('p1', 'LIKE');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/reactions/count', {
                params: { contentId: 'p1', type: 'LIKE' },
            });
            expect(result).toBe(5);
        });
    });

    describe('fetchGetReactionsByUser', () => {
        it('calls GET with userId and contentType as params and optional pageParams', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            const result = await fetchGetReactionsByUser('u1', 'POST', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/reactions/user', {
                params: { userId: 'u1', contentType: 'POST', pageParams: '?page=1' },
            });
            expect(result).toEqual({ content: [] });
        });

        it('omits pageParams when not provided', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchGetReactionsByUser('u1', 'POST');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/reactions/user', {
                params: { userId: 'u1', contentType: 'POST' },
            });
        });
    });
});
