jest.mock('@/api/requests/postRequests', () => ({
    fetchReaction: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { useToggleReaction } from '@/services/data/useReactionData';
import { fetchReaction } from '@/api/requests/postRequests';
import { useAuthStore } from '@/services/store/zustand';

const mockFetchReaction = fetchReaction as jest.Mock;
const mockUseAuthStore = useAuthStore as jest.Mock;

const createWrapper = () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    return ({ children }: { children: React.ReactNode }) => (
        React.createElement(QueryClientProvider, { client: queryClient }, children)
    );
};

describe('useToggleReaction', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchReaction on mutate', async () => {
        mockFetchReaction.mockResolvedValue({});

        const { result } = renderHook(() => useToggleReaction('post-1'), {
            wrapper: createWrapper(),
        });

        await act(async () => {
            result.current.mutate({ type: 'LIKE', postId: 'post-1' });
        });

        expect(mockFetchReaction).toHaveBeenCalledWith(
            { type: 'LIKE', postId: 'post-1' },
            'test-token'
        );
    });

    it('should have correct initial state', () => {
        mockFetchReaction.mockResolvedValue({});

        const { result } = renderHook(() => useToggleReaction('post-1'), {
            wrapper: createWrapper(),
        });

        expect(result.current.isIdle).toBe(true);
    });
});
