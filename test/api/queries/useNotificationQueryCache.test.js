import { jest } from '@jest/globals';
import { clearQueryCache, getQueryData, setQueryData } from '@/core/queryCache';
import {
    handleReceivedNotifcation,
    handleSeenNotification,
    getNotificationsCache,
} from '@/api/queries/useNotificationQueryCache';

describe('useNotificationQueryCache', () => {
    beforeEach(() => {
        clearQueryCache();
    });

    afterEach(() => {
        clearQueryCache();
    });

    describe('handleReceivedNotifcation', () => {
        it('pushes the notification into the last page of cached data', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: ['n1'] }],
                pageParams: [0],
            };
            setQueryData(['notifications'], existingData);

            handleReceivedNotifcation({ id: 'n2', text: 'new' });

            const newData = getQueryData(['notifications']);
            expect(newData.pages[0].content[0]).toEqual({ id: 'n2', text: 'new' });
        });
    });

    describe('handleSeenNotification', () => {
        it('marks the notification as seen in the cached pages', () => {
            const existingData = {
                pages: [{ page: { number: 0 }, content: [{ id: 'n1', isSeen: false }] }],
                pageParams: [0],
            };
            setQueryData(['notifications'], existingData);

            handleSeenNotification({ notificationId: 'n1' });

            const newData = getQueryData(['notifications']);
            expect(newData.pages[0].content[0].isSeen).toBe(true);
        });
    });

    describe('getNotificationsCache', () => {
        it('returns the cached notifications', () => {
            setQueryData(['notifications'], { pages: [] });

            const result = getNotificationsCache();

            expect(result).toEqual({ pages: [] });
        });
    });
});
