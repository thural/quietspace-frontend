import { jest } from '@jest/globals';

let getNotifications, countPendingNotifications;

beforeAll(async () => {
    jest.unstable_mockModule('@/api/requests/notificationRequests', () => ({
        fetchNotifications: jest.fn(),
        fetchCountOfPendingNotifications: jest.fn(),
    }));
    jest.unstable_mockModule('@/modules/store/stores.js', () => ({
        useAuthStore: {
            getState: jest.fn(() => ({ isAuthenticated: true })),
        },
        useNotificationStore: {
            getState: jest.fn(() => ({ setClientMethods: jest.fn() })),
        },
    }));
    jest.unstable_mockModule('@/modules/cache', () => ({
        setQueryData: jest.fn(),
        getQueryData: jest.fn(),
        invalidateQueries: jest.fn(),
    }));
    jest.unstable_mockModule('@/modules/fetch', () => ({
        buildPageParams: jest.fn((page, size) => `?page=${page}&size=${size}`),
    }));

    const mod = await import('@/services/data/useNotificationData.js');
    getNotifications = mod.getNotifications;
    countPendingNotifications = mod.countPendingNotifications;
});

describe('useNotificationData', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getNotifications', () => {
        it('returns undefined when not authenticated', async () => {
            const { useAuthStore } = await import('@/modules/store/stores.js');
            useAuthStore.getState.mockReturnValueOnce({ isAuthenticated: false });

            const result = await getNotifications();

            expect(result).toBeUndefined();
        });

        it('fetches notifications with page params', async () => {
            const { fetchNotifications } = await import('@/api/requests/notificationRequests');
            const { buildPageParams } = await import('@/modules/fetch');
            fetchNotifications.mockResolvedValue({ content: [] });

            const result = await getNotifications(1);

            expect(buildPageParams).toHaveBeenCalledWith(1, 9);
            expect(fetchNotifications).toHaveBeenCalledWith('?page=1&size=9');
            expect(result).toEqual({ content: [] });
        });

        it('returns undefined on error', async () => {
            const { fetchNotifications } = await import('@/api/requests/notificationRequests');
            fetchNotifications.mockRejectedValue(new Error('network'));

            const result = await getNotifications();

            expect(result).toBeUndefined();
        });
    });

    describe('countPendingNotifications', () => {
        it('fetches and returns the notification count', async () => {
            const { fetchCountOfPendingNotifications } = await import('@/api/requests/notificationRequests');
            fetchCountOfPendingNotifications.mockResolvedValue(3);

            const result = await countPendingNotifications();

            expect(fetchCountOfPendingNotifications).toHaveBeenCalled();
            expect(result).toBe(3);
        });

        it('returns undefined on error', async () => {
            const { fetchCountOfPendingNotifications } = await import('@/api/requests/notificationRequests');
            fetchCountOfPendingNotifications.mockRejectedValue(new Error('network'));

            const result = await countPendingNotifications();

            expect(result).toBeUndefined();
        });
    });
});
