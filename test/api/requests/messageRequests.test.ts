jest.mock('@/api/requests/fetchApiUtils');

import {
    fetchMessages,
    fetchCreateMessage,
    fetchDeleteMessage,
} from '@/api/requests/messageRequests';
import { getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

const mockGetWrappedApiResponse = getWrappedApiResponse as jest.Mock;

describe('messageRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockGetWrappedApiResponse.mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue({}) });
    });

    it('fetchMessages should GET messages by chat id', async () => {
        await fetchMessages('chat1', 'token', '?cursor=10');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/messages/chat/chat1?cursor=10'), 'GET', null, 'token');
    });

    it('fetchCreateMessage should POST new message', async () => {
        const body = { chatId: 'chat1', text: 'hello' };
        await fetchCreateMessage(body, 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/messages'), 'POST', body, 'token');
    });

    it('fetchDeleteMessage should DELETE message', async () => {
        await fetchDeleteMessage('token', 'msg1');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/messages/msg1'), 'DELETE', null, 'token');
    });
});
