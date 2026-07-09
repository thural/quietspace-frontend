jest.mock('@/api/requests/userRequests', () => ({
    fetchUser: jest.fn(),
    fetchUsersByQuery: jest.fn(),
    fetchUserById: jest.fn(),
    fetchFollowers: jest.fn(),
    fetchFollowings: jest.fn(),
    fetchFollowUser: jest.fn(),
    fetchUnfollowUser: jest.fn(),
    fetchBlockUserById: jest.fn(),
    fetchSaveSettings: jest.fn(),
    fetchUploadPhoto: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

jest.mock('@/api/queries/userQueries', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react';
import React from 'react';
import { useGetCurrentUser, useQueryUsers, useGetUserById, useFollowUser, useUnfollowUser } from '@/services/data/useUserData';
import { fetchUser, fetchUsersByQuery, fetchUserById, fetchFollowUser, fetchUnfollowUser } from '@/api/requests/userRequests';
import { useAuthStore } from '@/services/store/zustand';
import useUserQueries from '@/api/queries/userQueries';

const mockFetchUser = fetchUser as jest.Mock;
const mockFetchUsersByQuery = fetchUsersByQuery as jest.Mock;
const mockFetchUserById = fetchUserById as jest.Mock;
const mockFetchFollowUser = fetchFollowUser as jest.Mock;
const mockFetchUnfollowUser = fetchUnfollowUser as jest.Mock;
const mockUseAuthStore = useAuthStore as jest.Mock;
const mockUseUserQueries = useUserQueries as jest.Mock;

const createWrapper = () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    return ({ children }: { children: React.ReactNode }) => (
        React.createElement(QueryClientProvider, { client: queryClient }, children)
    );
};

describe('useGetCurrentUser', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({
            data: { accessToken: 'test-token' },
            isAuthenticated: true,
        });
    });

    it('should call fetchUser with access token', async () => {
        mockFetchUser.mockResolvedValue({ id: 'user-1', username: 'testuser' });

        renderHook(() => useGetCurrentUser(), { wrapper: createWrapper() });

        await waitFor(() => expect(mockFetchUser).toHaveBeenCalledWith('test-token'));
    });

    it('should be disabled when not authenticated', () => {
        mockUseAuthStore.mockReturnValue({ data: { accessToken: '' }, isAuthenticated: false });

        renderHook(() => useGetCurrentUser(), { wrapper: createWrapper() });

        expect(mockFetchUser).not.toHaveBeenCalled();
    });
});

describe('useQueryUsers', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
        mockUseUserQueries.mockReturnValue({ getSignedUser: jest.fn().mockReturnValue({ id: 'self-1' }) });
    });

    it('should call fetchUsersByQuery on mutate', async () => {
        mockFetchUsersByQuery.mockResolvedValue({ content: [] });

        const { result } = renderHook(() => useQueryUsers(), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate('search term');
        });

        expect(mockFetchUsersByQuery).toHaveBeenCalledWith('search term', 'test-token');
    });
});

describe('useGetUserById', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({
            data: { accessToken: 'test-token' },
            isAuthenticated: true,
        });
    });

    it('should call fetchUserById', async () => {
        mockFetchUserById.mockResolvedValue({ id: 'user-2' });

        renderHook(() => useGetUserById('user-2'), { wrapper: createWrapper() });

        await waitFor(() => expect(mockFetchUserById).toHaveBeenCalledWith('user-2', 'test-token'));
    });
});

describe('useFollowUser', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchFollowUser on mutate', async () => {
        mockFetchFollowUser.mockResolvedValue({});

        const { result } = renderHook(() => useFollowUser('target-user'), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate('target-user');
        });

        expect(mockFetchFollowUser).toHaveBeenCalledWith('target-user', 'test-token');
    });
});

describe('useUnfollowUser', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchUnfollowUser on mutate', async () => {
        mockFetchUnfollowUser.mockResolvedValue({});

        const { result } = renderHook(() => useUnfollowUser('target-user'), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate('target-user');
        });

        expect(mockFetchUnfollowUser).toHaveBeenCalledWith('target-user', 'test-token');
    });
});
