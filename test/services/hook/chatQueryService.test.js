import { jest } from '@jest/globals';

let chatQueryService;

beforeAll(async () => {
    jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
        getSignedUserElseThrow: jest.fn(() => ({ id: 'u1', username: 'alice' })),
    }));
    jest.unstable_mockModule('@/api/queries/useChatQueryCache', () => ({
        getChatsCache: jest.fn(() => []),
        insertMessageCache: jest.fn(),
        insertInitChatCache: jest.fn(),
    }));
    jest.unstable_mockModule('@/services/data/useUserData', () => ({
        queryUsers: jest.fn(),
    }));
    jest.unstable_mockModule('@/modules/router/index.js', () => ({
        RouterService: {
            navigatePath: jest.fn(),
        },
    }));

    const mod = await import('@/services/hook/chat/chatQueryService.js');
    chatQueryService = mod.default;
});

describe('chatQueryService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('handleChatCreation', () => {
        it('throws when chats have not loaded', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            getChatsCache.mockReturnValue(undefined);

            const service = chatQueryService();
            await expect(service.handleChatCreation({ preventDefault: jest.fn() }, { id: 'u2' })).rejects.toThrow('Chats have not loaded');
        });

        it('returns early when the chat already exists', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { insertMessageCache } = await import('@/api/queries/useChatQueryCache');
            getChatsCache.mockReturnValue([
                { id: 'c1', members: [{ id: 'u1' }, { id: 'u2' }] },
            ]);

            const service = chatQueryService();
            const result = await service.handleChatCreation({ preventDefault: jest.fn() }, { id: 'u2' });

            expect(result).toBeUndefined();
            expect(insertMessageCache).not.toHaveBeenCalled();
        });

        it('inserts a new chat and message into cache when chat does not exist', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { insertMessageCache, insertInitChatCache } = await import('@/api/queries/useChatQueryCache');
            getChatsCache.mockReturnValue([]);

            const service = chatQueryService();
            const preventDefault = jest.fn();
            await service.handleChatCreation({ preventDefault }, { id: 'u2', username: 'bob' });

            expect(insertMessageCache).toHaveBeenCalledTimes(1);
            expect(insertInitChatCache).toHaveBeenCalledTimes(1);
            expect(preventDefault).toHaveBeenCalled();
        });

        it('uses RouterService.navigatePath instead of window.location.href', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { RouterService } = await import('@/modules/router/index.js');
            getChatsCache.mockReturnValue([]);

            const service = chatQueryService();
            const preventDefault = jest.fn();
            await service.handleChatCreation({ preventDefault }, { id: 'u2', username: 'bob' });

            expect(RouterService.navigatePath).toHaveBeenCalledWith(expect.stringMatching(/^\/chat\//));
        });
    });

    describe('handleQuerySubmit', () => {
        it('queries users with the provided value', async () => {
            const { queryUsers } = await import('@/services/data/useUserData');
            queryUsers.mockImplementation((_query, cb) => {
                cb([{ id: 'u1' }]);
                return Promise.resolve();
            });

            const service = chatQueryService();
            service.handleQuerySubmit('alice');

            expect(queryUsers).toHaveBeenCalledWith('alice', expect.any(Function));
        });
    });

    describe('handleInputChange', () => {
        it('triggers query and onFocus when value is non-empty', async () => {
            const { queryUsers } = await import('@/services/data/useUserData');
            queryUsers.mockImplementation((_query, cb) => {
                cb([{ id: 'u1' }]);
                return Promise.resolve();
            });

            const service = chatQueryService();
            const onFocus = jest.fn();

            service.handleInputChange('ali', onFocus);

            expect(queryUsers).toHaveBeenCalledWith('ali', expect.any(Function));
            expect(onFocus).toHaveBeenCalled();
        });

        it('clears results when value is empty', async () => {
            const service = chatQueryService();
            const onFocus = jest.fn();

            service.handleInputChange('', onFocus);

            expect(service.queryResult).toEqual([]);
            expect(onFocus).not.toHaveBeenCalled();
        });
    });
});
