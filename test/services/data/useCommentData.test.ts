jest.mock('@/api/requests/commentRequests', () => ({
    fetchCommentsByPostId: jest.fn(),
    fetchLatestComment: jest.fn(),
    fetchCreateComment: jest.fn(),
    fetchDeleteComment: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react';
import React from 'react';
import { useGetComments, useGetLatestComment, usePostComment, useDeleteComment } from '@/services/data/useCommentData';
import { fetchCommentsByPostId, fetchLatestComment, fetchCreateComment, fetchDeleteComment } from '@/api/requests/commentRequests';
import { useAuthStore } from '@/services/store/zustand';

const mockFetchCommentsByPostId = fetchCommentsByPostId as jest.Mock;
const mockFetchLatestComment = fetchLatestComment as jest.Mock;
const mockFetchCreateComment = fetchCreateComment as jest.Mock;
const mockFetchDeleteComment = fetchDeleteComment as jest.Mock;
const mockUseAuthStore = useAuthStore as jest.Mock;

const createWrapper = () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    return ({ children }: { children: React.ReactNode }) => (
        React.createElement(QueryClientProvider, { client: queryClient }, children)
    );
};

describe('useGetComments', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchCommentsByPostId', async () => {
        mockFetchCommentsByPostId.mockResolvedValue({ items: [], nextCursor: null });

        renderHook(() => useGetComments('post-1'), { wrapper: createWrapper() });

        await waitFor(() =>
            expect(mockFetchCommentsByPostId).toHaveBeenCalledWith('post-1', 'test-token')
        );
    });
});

describe('useGetLatestComment', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchLatestComment', async () => {
        mockFetchLatestComment.mockResolvedValue({ id: 'comment-1' });

        renderHook(() => useGetLatestComment('user-1', 'post-1'), { wrapper: createWrapper() });

        await waitFor(() =>
            expect(mockFetchLatestComment).toHaveBeenCalledWith('user-1', 'post-1', 'test-token')
        );
    });
});

describe('usePostComment', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchCreateComment on mutate', async () => {
        mockFetchCreateComment.mockResolvedValue({ id: 'comment-1' });

        const { result } = renderHook(() => usePostComment({ postId: 'post-1' }), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate({ postId: 'post-1', content: 'nice post' });
        });

        expect(mockFetchCreateComment).toHaveBeenCalledWith(
            { postId: 'post-1', content: 'nice post' },
            'test-token'
        );
    });
});

describe('useDeleteComment', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchDeleteComment on mutate', async () => {
        mockFetchDeleteComment.mockResolvedValue({});

        const { result } = renderHook(() => useDeleteComment(), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate('comment-1');
        });

        expect(mockFetchDeleteComment).toHaveBeenCalledWith('comment-1', 'test-token');
    });
});
