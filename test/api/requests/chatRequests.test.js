import { jest } from '@jest/globals';

let fetchChatByUserId, fetchChatById, fetchCreateChat, fetchAddMemberWithId, fetchPopMemberWithId, fetchDeleteChat, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { get: jest.fn(), post: jest.fn(), patch: jest.fn(), delete: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/chatRequests');
    fetchChatByUserId = mod.fetchChatByUserId;
    fetchChatById = mod.fetchChatById;
    fetchCreateChat = mod.fetchCreateChat;
    fetchAddMemberWithId = mod.fetchAddMemberWithId;
    fetchPopMemberWithId = mod.fetchPopMemberWithId;
    fetchDeleteChat = mod.fetchDeleteChat;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('chatRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchChatByUserId', () => {
        it('calls GET with the user ID in the member path', async () => {
            apiClient.get.mockResolvedValue([]);

            const result = await fetchChatByUserId('u1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/chats/members/u1');
            expect(result).toEqual([]);
        });
    });

    describe('fetchChatById', () => {
        it('calls GET with the chat ID in the path', async () => {
            apiClient.get.mockResolvedValue({ id: 'c1' });

            const result = await fetchChatById('c1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/chats/c1');
            expect(result).toEqual({ id: 'c1' });
        });
    });

    describe('fetchCreateChat', () => {
        it('calls POST with the chat body', async () => {
            const body = { memberIds: ['u1', 'u2'], isGroup: false };
            apiClient.post.mockResolvedValue({ id: 'c1', ...body });

            const result = await fetchCreateChat(body);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/chats', body);
            expect(result).toEqual({ id: 'c1', ...body });
        });
    });

    describe('fetchAddMemberWithId', () => {
        it('calls PATCH with chat and user IDs in the path', async () => {
            apiClient.patch.mockResolvedValue({ added: true });

            const result = await fetchAddMemberWithId('c1', 'u2');

            expect(apiClient.patch).toHaveBeenCalledWith('/api/v1/chats/c1/members/add/u2');
            expect(result).toEqual({ added: true });
        });
    });

    describe('fetchPopMemberWithId', () => {
        it('calls PATCH with chat and user IDs in the path', async () => {
            apiClient.patch.mockResolvedValue({ removed: true });

            const result = await fetchPopMemberWithId('c1', 'u2');

            expect(apiClient.patch).toHaveBeenCalledWith('/api/v1/chats/c1/members/remove/u2');
            expect(result).toEqual({ removed: true });
        });
    });

    describe('fetchDeleteChat', () => {
        it('calls DELETE with the chat ID', async () => {
            apiClient.delete.mockResolvedValue({});

            const result = await fetchDeleteChat('c1');

            expect(apiClient.delete).toHaveBeenCalledWith('/api/v1/chats/c1');
            expect(result).toEqual({});
        });
    });
});
