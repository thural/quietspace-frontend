jest.mock('@/api/requests/fetchApiUtils');

import {
    fetchNotifications,
    fetchNotificationsByType,
    fetchCountOfPendingNotifications,
    fetchSeenNotification,
} from '@/api/requests/notificationRequests';
import { getWrappedApiResponse } from '@/api/requests/fetchApiUtils';

const mockGetWrappedApiResponse = getWrappedApiResponse as jest.Mock;

describe('notificationRequests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockGetWrappedApiResponse.mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue({}) });
    });

    it('fetchNotifications should GET notifications', async () => {
        await fetchNotifications('token', '?cursor=5');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/notifications?cursor=5'), 'GET', null, 'token');
    });

    it('fetchNotificationsByType should GET notifications by type', async () => {
        await fetchNotificationsByType('FOLLOW_REQUEST', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/notifications/type/FOLLOW_REQUEST'), 'GET', null, 'token');
    });

    it('fetchCountOfPendingNotifications should GET unread count', async () => {
        mockGetWrappedApiResponse.mockResolvedValue({ ok: true, json: jest.fn().mockResolvedValue(3) });
        const count = await fetchCountOfPendingNotifications('token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/notifications/unread/count'), 'GET', null, 'token');
        expect(count).toBe(3);
    });

    it('fetchSeenNotification should PUT notification as seen', async () => {
        await fetchSeenNotification('notif1', 'token');
        expect(mockGetWrappedApiResponse).toHaveBeenCalledWith(expect.stringContaining('/notifications/notif1/read'), 'PUT', null, 'token');
    });
});
