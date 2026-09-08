import { jest } from '@jest/globals';

let chatMessagingService;

beforeAll(async () => {
    jest.unstable_mockModule('@/modules/store/stores.js', () => ({
        useAuthStore: {
            getState: jest.fn(() => ({
                data: { userId: 'u1' },
            })),
        },
        useChatStore: {
            getState: jest.fn(() => ({
                clientMethods: {
                    sendChatMessage: jest.fn(),
                    isClientConnected: true,
                },
            })),
        },
    }));
    jest.unstable_mockModule('@/api/queries/useChatQueryCache', () => ({
        getChatsCache: jest.fn(() => []),
        updateInitChatCache: jest.fn(),
    }));
    jest.unstable_mockModule('@/services/data/useChatData', () => ({
        createChat: jest.fn(),
    }));
    jest.unstable_mockModule('@/modules/router/index.js', () => ({
        RouterService: {
            navigatePath: jest.fn(),
        },
    }));

    const mod = await import('@/services/hook/chat/chatMessagingService.js');
    chatMessagingService = mod.chatMessagingService;
});

describe('chatMessagingService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('findOrCreateChat', () => {
        it('returns existing chat ID when a chat with the recipient already exists', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            getChatsCache.mockReturnValue([
                { id: 'c1', members: [{ id: 'u1' }, { id: 'u2' }] },
            ]);

            const { findOrCreateChat } = chatMessagingService();
            const chatId = findOrCreateChat('u2', 'hello');

            expect(chatId).toBe('c1');
        });

        it('returns undefined and creates a new chat when no existing chat is found', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { createChat } = await import('@/services/data/useChatData');
            getChatsCache.mockReturnValue([]);
            createChat.mockResolvedValue({ id: 'c-new' });

            const { findOrCreateChat } = chatMessagingService();
            const chatId = findOrCreateChat('u2', 'hello');

            expect(chatId).toBeUndefined();
            expect(createChat).toHaveBeenCalledWith(
                {
                    isGroupChat: false,
                    recipientId: 'u2',
                    text: 'hello',
                    userIds: ['u1', 'u2'],
                },
                expect.any(Object)
            );
        });
    });

    describe('sendMessage', () => {
        it('sends a message when an existing chat is found', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { useChatStore } = await import('@/modules/store/stores.js');
            const sendChatMessage = jest.fn();
            useChatStore.getState.mockReturnValue({
                clientMethods: { sendChatMessage, isClientConnected: true },
            });
            getChatsCache.mockReturnValue([
                { id: 'c1', members: [{ id: 'u1' }, { id: 'u2' }] },
            ]);

            const { sendMessage } = chatMessagingService();
            sendMessage({ recipientId: 'u2', text: 'hello' });

            expect(sendChatMessage).toHaveBeenCalledWith({
                chatId: 'c1',
                senderId: 'u1',
                recipientId: 'u2',
                text: 'hello',
            });
        });

        it('sends an additional post-link message when postId is provided', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { useChatStore } = await import('@/modules/store/stores.js');
            const sendChatMessage = jest.fn();
            useChatStore.getState.mockReturnValue({
                clientMethods: { sendChatMessage, isClientConnected: true },
            });
            getChatsCache.mockReturnValue([
                { id: 'c1', members: [{ id: 'u1' }, { id: 'u2' }] },
            ]);

            const { sendMessage } = chatMessagingService();
            sendMessage({ recipientId: 'u2', text: 'hello', postId: 'p1' });

            expect(sendChatMessage).toHaveBeenCalledTimes(2);
            expect(sendChatMessage).toHaveBeenLastCalledWith({
                chatId: 'c1',
                senderId: 'u1',
                recipientId: 'u2',
                text: '##MP## p1',
            });
        });

        it('does not send a message when no existing chat is found', async () => {
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { useChatStore } = await import('@/modules/store/stores.js');
            const sendChatMessage = jest.fn();
            useChatStore.getState.mockReturnValue({
                clientMethods: { sendChatMessage, isClientConnected: true },
            });
            getChatsCache.mockReturnValue([]);

            const { sendMessage } = chatMessagingService();
            sendMessage({ recipientId: 'u2', text: 'hello' });

            expect(sendChatMessage).not.toHaveBeenCalled();
        });
    });

    describe('isClientConnected', () => {
        it('exposes the connection status from the chat store', async () => {
            const { useChatStore } = await import('@/modules/store/stores.js');
            useChatStore.getState.mockReturnValue({
                clientMethods: { sendChatMessage: jest.fn(), isClientConnected: false },
            });

            const { isClientConnected } = chatMessagingService();
            expect(isClientConnected).toBe(false);
        });
    });

    describe('navigation', () => {
        it('uses RouterService.navigatePath instead of window.location.href', async () => {
            const { RouterService } = await import('@/modules/router/index.js');
            const { getChatsCache } = await import('@/api/queries/useChatQueryCache');
            const { createChat } = await import('@/services/data/useChatData');
            getChatsCache.mockReturnValue([]);
            createChat.mockImplementation((_body, callbacks) => {
                if (callbacks && callbacks.onSuccess) {
                    callbacks.onSuccess({ id: 'c-new' });
                }
                return Promise.resolve();
            });

            const { findOrCreateChat } = chatMessagingService();
            findOrCreateChat('u2', 'hello');

            expect(RouterService.navigatePath).toHaveBeenCalledWith('/chat/c-new');
        });
    });
});
