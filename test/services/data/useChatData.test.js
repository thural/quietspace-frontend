import { jest } from '@jest/globals';

let getChats, createChat, getMessagesByChatId, deleteChat;

beforeAll(async () => {
    jest.unstable_mockModule('@/api/requests/chatRequests', () => ({
        fetchChatByUserId: jest.fn(),
        fetchCreateChat: jest.fn(),
        fetchDeleteChat: jest.fn(),
    }));
    jest.unstable_mockModule('@/api/requests/messageRequests', () => ({
        fetchMessages: jest.fn(),
    }));
    jest.unstable_mockModule('@/services/store/zustand', () => ({
        useAuthStore: {
            getState: jest.fn(() => ({ data: { userId: 'u1' }, isAuthenticated: true })),
        },
    }));
    jest.unstable_mockModule('@/core/queryCache', () => ({
        setQueryData: jest.fn(),
    }));
    jest.unstable_mockModule('@/utils/fetchUtils', () => ({
        buildPageParams: jest.fn((page, size) => `?page=${page}&size=${size}`),
        getNextPageParam: jest.fn(),
    }));

    const mod = await import('@/services/data/useChatData.js');
    getChats = mod.getChats;
    createChat = mod.createChat;
    getMessagesByChatId = mod.getMessagesByChatId;
    deleteChat = mod.deleteChat;
});

describe('useChatData', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getChats', () => {
        it('fetches chats for the authenticated user and stores them in cache', async () => {
            const { fetchChatByUserId } = await import('@/api/requests/chatRequests');
            const { setQueryData } = await import('@/core/queryCache');
            fetchChatByUserId.mockResolvedValue([{ id: 'c1' }]);

            const result = await getChats();

            expect(fetchChatByUserId).toHaveBeenCalledWith('u1');
            expect(setQueryData).toHaveBeenCalledWith(['chats'], [{ id: 'c1' }]);
            expect(result).toEqual([{ id: 'c1' }]);
        });

        it('logs and returns undefined on error', async () => {
            const { fetchChatByUserId } = await import('@/api/requests/chatRequests');
            const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
            fetchChatByUserId.mockRejectedValue(new Error('network'));

            const result = await getChats();

            expect(result).toBeUndefined();
            expect(consoleSpy).toHaveBeenCalledWith('error fetching chats:', 'network');
            consoleSpy.mockRestore();
        });
    });

    describe('createChat', () => {
        it('creates a chat and calls onSuccess', async () => {
            const { fetchCreateChat } = await import('@/api/requests/chatRequests');
            fetchCreateChat.mockResolvedValue({ id: 'c1' });
            const onSuccess = jest.fn();

            const result = await createChat({ memberIds: ['u1', 'u2'] }, { onSuccess });

            expect(fetchCreateChat).toHaveBeenCalledWith({ memberIds: ['u1', 'u2'] });
            expect(onSuccess).toHaveBeenCalledWith({ id: 'c1' });
            expect(result).toEqual({ id: 'c1' });
        });

        it('calls onError when creation fails', async () => {
            const { fetchCreateChat } = await import('@/api/requests/chatRequests');
            fetchCreateChat.mockRejectedValue(new Error('fail'));
            const onError = jest.fn();

            const result = await createChat({ memberIds: ['u1'] }, { onError });

            expect(onError).toHaveBeenCalledWith(expect.any(Error));
            expect(result).toBeUndefined();
        });
    });

    describe('getMessagesByChatId', () => {
        it('returns undefined when not authenticated or chatId is missing', async () => {
            const { useAuthStore } = await import('@/services/store/zustand');
            useAuthStore.getState.mockReturnValueOnce({ isAuthenticated: false });

            const result = await getMessagesByChatId(undefined);

            expect(result).toBeUndefined();
        });

        it('fetches messages with built page params', async () => {
            const { fetchMessages } = await import('@/api/requests/messageRequests');
            const { buildPageParams } = await import('@/utils/fetchUtils');
            fetchMessages.mockResolvedValue({ content: [] });

            const result = await getMessagesByChatId('c1', 1);

            expect(buildPageParams).toHaveBeenCalledWith(1, 9);
            expect(fetchMessages).toHaveBeenCalledWith('c1', '?page=1&size=9');
            expect(result).toEqual({ content: [] });
        });
    });

    describe('deleteChat', () => {
        it('throws when chatId is undefined', async () => {
            await expect(deleteChat(undefined, {})).rejects.toThrow('chatId is undefined');
        });

        it('deletes a chat and calls onSuccess', async () => {
            const { fetchDeleteChat } = await import('@/api/requests/chatRequests');
            fetchDeleteChat.mockResolvedValue({});
            const onSuccess = jest.fn();

            const result = await deleteChat('c1', { onSuccess });

            expect(fetchDeleteChat).toHaveBeenCalledWith('c1');
            expect(onSuccess).toHaveBeenCalledWith({});
            expect(result).toEqual({});
        });

        it('calls onError when deletion fails', async () => {
            const { fetchDeleteChat } = await import('@/api/requests/chatRequests');
            fetchDeleteChat.mockRejectedValue(new Error('fail'));
            const onError = jest.fn();

            await deleteChat('c1', { onError });

            expect(onError).toHaveBeenCalledWith(expect.any(Error));
        });
    });
});
