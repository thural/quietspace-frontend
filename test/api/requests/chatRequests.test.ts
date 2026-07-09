jest.mock('@/api/requests/fetchApiUtils');

import {
    fetchChatByUserId,
    fetchChatById,
    fetchCreateChat,
    fetchAddMemberWithId,
    fetchPopMemberWithId,
    fetchDeleteChat,
} from '@/api/requests/chatRequests';
import { getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

const mockGetWrappedApiResponse = getWrappedApiResponse as jest.Mock;

describe('chatRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockGetWrappedApiResponse.mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue({}) });
    });

    it('fetchChatByUserId should GET chats', async () => {
        await fetchChatByUserId('token', '?page=1');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/chats?page=1'), 'GET', null, 'token');
    });

    it('fetchChatById should GET chat by id', async () => {
        await fetchChatById('chat1', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/chats/chat1'), 'GET', null, 'token');
    });

    it('fetchCreateChat should POST new chat', async () => {
        const body = { participantIds: ['user1'], name: 'group' };
        await fetchCreateChat(body, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/chats'), 'POST', body, 'token');
    });

    it('fetchAddMemberWithId should POST participant', async () => {
        await fetchAddMemberWithId('chat1', 'user2', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/chats/chat1/participants'), 'POST', null, 'token');
    });

    it('fetchPopMemberWithId should DELETE participant', async () => {
        await fetchPopMemberWithId('chat1', 'user2', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/chats/chat1/participants/user2'), 'DELETE', null, 'token');
    });

    it('fetchDeleteChat should DELETE chat', async () => {
        await fetchDeleteChat('chat1', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/chats/chat1'), 'DELETE', null, 'token');
    });
});
