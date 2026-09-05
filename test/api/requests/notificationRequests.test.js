import { jest } from '@jest/globals';

let fetchNotifications, fetchNotificationsByType, fetchCountOfPendingNotifications, fetchSeenNotification, fetchProcessNotification, fetchProcessReactionNotification, apiClient;

beforeAll(async () => {
    await jest.unstable_mockModule('@/modules/network', () => ({
        NetworkService: { get: jest.fn(), post: jest.fn() },
        default: {},
        registerNetworkService: jest.fn(),
    }));

    const mod = await import('@/api/requests/notificationRequests');
    fetchNotifications = mod.fetchNotifications;
    fetchNotificationsByType = mod.fetchNotificationsByType;
    fetchCountOfPendingNotifications = mod.fetchCountOfPendingNotifications;
    fetchSeenNotification = mod.fetchSeenNotification;
    fetchProcessNotification = mod.fetchProcessNotification;
    fetchProcessReactionNotification = mod.fetchProcessReactionNotification;
    apiClient = (await import('@/modules/network')).NetworkService;
});

describe('notificationRequests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('fetchNotifications', () => {
        it('calls GET on the notifications URL and returns the response', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            const result = await fetchNotifications();

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/notifications');
            expect(result).toEqual({ content: [] });
        });

        it('appends page params when provided', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchNotifications('?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/notifications?page=1');
        });
    });

    describe('fetchNotificationsByType', () => {
        it('calls GET with the type in the path and page params', async () => {
            apiClient.get.mockResolvedValue({ content: [] });

            await fetchNotificationsByType('REACTION', '?page=1');

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/notifications/type/REACTION?page=1');
        });
    });

    describe('fetchCountOfPendingNotifications', () => {
        it('calls GET on the count-pending endpoint', async () => {
            apiClient.get.mockResolvedValue(3);

            const result = await fetchCountOfPendingNotifications();

            expect(apiClient.get).toHaveBeenCalledWith('/api/v1/notifications/count-pending');
            expect(result).toBe(3);
        });
    });

    describe('fetchSeenNotification', () => {
        it('calls POST with the content ID in the path', async () => {
            apiClient.post.mockResolvedValue({ seen: true });

            const result = await fetchSeenNotification('n1');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/notifications/seen/n1');
            expect(result).toEqual({ seen: true });
        });
    });

    describe('fetchProcessNotification', () => {
        it('calls POST with type and contentId as query params', async () => {
            apiClient.post.mockResolvedValue({});

            const result = await fetchProcessNotification('POST', 'p1');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/notifications/process', null, {
                params: { type: 'POST', contentId: 'p1' },
            });
            expect(result).toEqual({});
        });
    });

    describe('fetchProcessReactionNotification', () => {
        it('calls POST with reaction type and contentId as query params', async () => {
            apiClient.post.mockResolvedValue({});

            const result = await fetchProcessReactionNotification('LIKE', 'p1');

            expect(apiClient.post).toHaveBeenCalledWith('/api/v1/notifications/process-reaction', null, {
                params: { type: 'LIKE', contentId: 'p1' },
            });
            expect(result).toEqual({});
        });
    });
});
