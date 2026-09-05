import { jest } from '@jest/globals';

let fetchMessages, fetchCreateMessage, fetchDeleteMessage, fetchMessageById, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { get: jest.fn(), post: jest.fn(), delete: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/messageRequests');
    fetchMessages = mod.fetchMessages;
    fetchCreateMessage = mod.fetchCreateMessage;
    fetchDeleteMessage = mod.fetchDeleteMessage;
    fetchMessageById = mod.fetchMessageById;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('messageRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchMessages', () => {
        it('calls GET with the chat ID and optional page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchMessages('c1', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/messages/chat/c1?page=1');
        });

        it('uses the chat ID without trailing slash when no page params are provided', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchMessages('c1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/messages/chat/c1');
        });
    });

    describe('fetchCreateMessage', () => {
        it('calls POST with the message body', async () => {
            const body = { chatId: 'c1', text: 'hello' };
            apiClient.post.mockResolvedValue({ id: 'm1', ...body });

            const result = await fetchCreateMessage(body);

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/messages', body);
            expect(result).toEqual({ id: 'm1', ...body });
        });
    });

    describe('fetchDeleteMessage', () => {
        it('calls DELETE with the message ID in the path', async () => {
            apiClient.delete.mockResolvedValue({});

            const result = await fetchDeleteMessage('m1');

            expect(apiClient.delete).toHaveBeenCalledWith('/api/v1/messages/m1');
            expect(result).toEqual({});
        });
    });

    describe('fetchMessageById', () => {
        it('calls GET with chat and message IDs in the path', async () => {
            apiClient.get.mockResolvedValue({ id: 'm1' });

            const result = await fetchMessageById('c1', 'm1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/messages/chat/c1/message/m1');
            expect(result).toEqual({ id: 'm1' });
        });
    });
});
