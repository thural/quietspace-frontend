jest.mock('@/api/requests/notificationRequests', () => ({
    fetchNotifications: jest.fn(),
    fetchCountOfPendingNotifications: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react';
import React from 'react';
import { useGetNotifications, countPendingNotifications } from '@/services/data/useNotificationData';
import { fetchNotifications, fetchCountOfPendingNotifications } from '@/api/requests/notificationRequests';
import { useAuthStore } from '@/services/store/zustand';

const mockFetchNotifications = fetchNotifications as jest.Mock;
const mockFetchCount = fetchCountOfPendingNotifications as jest.Mock;
const mockUseAuthStore = useAuthStore as jest.Mock;

const createWrapper = () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    return ({ children }: { children: React.ReactNode }) => (
        React.createElement(QueryClientProvider, { client: queryClient }, children)
    );
};

describe('useGetNotifications', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' }, isAuthenticated: true });
    });

    it('should call fetchNotifications', async () => {
        mockFetchNotifications.mockResolvedValue({ items: [], nextCursor: null });

        renderHook(() => useGetNotifications(), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(mockFetchNotifications).toHaveBeenCalled());
    });

    it('should be disabled when not authenticated', () => {
        mockUseAuthStore.mockReturnValue({ data: { accessToken: '' }, isAuthenticated: false });

        renderHook(() => useGetNotifications(), {
            wrapper: createWrapper(),
        });

        expect(mockFetchNotifications).not.toHaveBeenCalled();
    });
});

describe('countPendingNotifications', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchCountOfPendingNotifications on mutate', async () => {
        mockFetchCount.mockResolvedValue(5);

        const { result } = renderHook(() => countPendingNotifications(), {
            wrapper: createWrapper(),
        });

        await act(async () => {
            result.current.mutate();
        });

        expect(mockFetchCount).toHaveBeenCalledWith('test-token');
    });
});
