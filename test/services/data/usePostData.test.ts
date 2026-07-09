jest.mock('@/api/requests/postRequests', () => ({
    fetchPosts: jest.fn(),
    fetchPostById: jest.fn(),
    fetchCreatePost: jest.fn(),
    fetchCreateRepost: jest.fn(),
    fetchEditPost: jest.fn(),
    fetchDeletePost: jest.fn(),
    fetchPostQuery: jest.fn(),
    fetchSavePost: jest.fn(),
    fetchVotePoll: jest.fn(),
    fetchSavedPostsByUser: jest.fn(),
    fetchRepliedPostsByUserId: jest.fn(),
    fetchPostsByUserId: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
    useNavigate: jest.fn(),
    useParams: jest.fn(),
}));

jest.mock('@/api/queries/usePostQueries', () => ({
    __esModule: true,
    default: jest.fn().mockReturnValue({
        insertPostCache: jest.fn(),
        updatePostCache: jest.fn(),
        deletePostCache: jest.fn(),
        getPostById: jest.fn(),
    }),
}));

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react';
import React from 'react';
import { useGetPagedPosts, useGetPostById, useCreatePost, useDeletePost, useQueryPosts, useVotePoll } from '@/services/data/usePostData';
import { fetchPosts, fetchPostById, fetchCreatePost, fetchDeletePost, fetchPostQuery, fetchVotePoll } from '@/api/requests/postRequests';
import { useAuthStore } from '@/services/store/zustand';

const mockFetchPosts = fetchPosts as jest.Mock;
const mockFetchPostById = fetchPostById as jest.Mock;
const mockFetchCreatePost = fetchCreatePost as jest.Mock;
const mockFetchDeletePost = fetchDeletePost as jest.Mock;
const mockFetchPostQuery = fetchPostQuery as jest.Mock;
const mockFetchVotePoll = fetchVotePoll as jest.Mock;
const mockUseAuthStore = useAuthStore as jest.Mock;

const createWrapper = () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    return ({ children }: { children: React.ReactNode }) => (
        React.createElement(QueryClientProvider, { client: queryClient }, children)
    );
};

describe('useGetPagedPosts', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' }, isAuthenticated: true });
    });

    it('should call fetchPosts', async () => {
        mockFetchPosts.mockResolvedValue({ items: [], nextCursor: null });

        renderHook(() => useGetPagedPosts(), { wrapper: createWrapper() });

        await waitFor(() => expect(mockFetchPosts).toHaveBeenCalledWith('test-token', expect.any(String)));
    });
});

describe('useGetPostById', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' }, isAuthenticated: true });
    });

    it('should call fetchPostById', async () => {
        mockFetchPostById.mockResolvedValue({ id: 'post-1' });

        renderHook(() => useGetPostById('post-1'), { wrapper: createWrapper() });

        await waitFor(() => expect(mockFetchPostById).toHaveBeenCalledWith('post-1', 'test-token'));
    });
});

describe('useCreatePost', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchCreatePost on mutate', async () => {
        mockFetchCreatePost.mockResolvedValue({ id: 'new-post' });

        const { result } = renderHook(() => useCreatePost(jest.fn()), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate({ content: 'hello' });
        });

        expect(mockFetchCreatePost).toHaveBeenCalledWith({ content: 'hello' }, 'test-token');
    });
});

describe('useDeletePost', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
        const { useParams, useNavigate } = require('react-router-dom');
        useParams.mockReturnValue({ postId: undefined });
        useNavigate.mockReturnValue(jest.fn());
    });

    it('should call fetchDeletePost on mutate', async () => {
        mockFetchDeletePost.mockResolvedValue({});

        const { result } = renderHook(() => useDeletePost('post-1'), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate();
        });

        expect(mockFetchDeletePost).toHaveBeenCalledWith('post-1', 'test-token');
    });
});

describe('useQueryPosts', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchPostQuery on mutate', async () => {
        mockFetchPostQuery.mockResolvedValue({ items: [], nextCursor: null });

        const { result } = renderHook(() => useQueryPosts(jest.fn()), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate('search');
        });

        expect(mockFetchPostQuery).toHaveBeenCalledWith('search', 'test-token');
    });

    it('should call callback on success', async () => {
        const callback = jest.fn();
        mockFetchPostQuery.mockResolvedValue({ items: [{ id: 'p1' }, { id: 'p2' }], nextCursor: null });

        const { result } = renderHook(() => useQueryPosts(callback), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate('search');
        });

        await waitFor(() => expect(callback).toHaveBeenCalledWith([{ id: 'p1' }, { id: 'p2' }]));
    });
});

describe('useVotePoll', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchVotePoll on mutate', async () => {
        mockFetchVotePoll.mockResolvedValue({});

        const { result } = renderHook(() => useVotePoll('post-1'), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate({ pollId: 'poll-1', optionId: 'opt-1' });
        });

        expect(mockFetchVotePoll).toHaveBeenCalledWith(
            { pollId: 'poll-1', optionId: 'opt-1' },
            'test-token'
        );
    });
});
