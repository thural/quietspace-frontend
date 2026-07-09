jest.mock('@/api/requests/chatRequests', () => ({
    fetchChatByUserId: jest.fn(),
    fetchCreateChat: jest.fn(),
    fetchDeleteChat: jest.fn(),
}));

jest.mock('@/api/requests/messageRequests', () => ({
    fetchMessages: jest.fn(),
}));

jest.mock('@/services/store/zustand', () => ({
    useAuthStore: jest.fn(),
}));

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react';
import React from 'react';
import { useGetChats, useCreateChat, useDeleteChat } from '@/services/data/useChatData';
import { fetchChatByUserId, fetchCreateChat, fetchDeleteChat } from '@/api/requests/chatRequests';
import { useAuthStore } from '@/services/store/zustand';

const mockFetchChatByUserId = fetchChatByUserId as jest.Mock;
const mockFetchCreateChat = fetchCreateChat as jest.Mock;
const mockFetchDeleteChat = fetchDeleteChat as jest.Mock;
const mockUseAuthStore = useAuthStore as jest.Mock;

const createWrapper = () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    return ({ children }: { children: React.ReactNode }) => (
        React.createElement(QueryClientProvider, { client: queryClient }, children)
    );
};

describe('useGetChats', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' }, isAuthenticated: true });
    });

    it('should call fetchChatByUserId', async () => {
        mockFetchChatByUserId.mockResolvedValue([]);

        renderHook(() => useGetChats(), { wrapper: createWrapper() });

        await waitFor(() => expect(mockFetchChatByUserId).toHaveBeenCalledWith('test-token'));
    });

    it('should be disabled when not authenticated', () => {
        mockUseAuthStore.mockReturnValue({ data: { accessToken: '' }, isAuthenticated: false });

        renderHook(() => useGetChats(), { wrapper: createWrapper() });

        expect(mockFetchChatByUserId).not.toHaveBeenCalled();
    });
});

describe('useCreateChat', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchCreateChat on mutate', async () => {
        mockFetchCreateChat.mockResolvedValue({ id: 'chat-1' });

        const { result } = renderHook(() => useCreateChat({}), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate({ participantId: 'user-2' });
        });

        expect(mockFetchCreateChat).toHaveBeenCalledWith({ participantId: 'user-2' }, 'test-token');
    });

    it('should call onSuccess callback', async () => {
        const onSuccess = jest.fn();
        const chatResponse = { id: 'chat-1' };
        mockFetchCreateChat.mockResolvedValue(chatResponse);

        const { result } = renderHook(() => useCreateChat({ onSuccess }), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate({ participantId: 'user-2' });
        });

        expect(onSuccess).toHaveBeenCalledWith(chatResponse, { participantId: 'user-2' }, undefined);
    });
});

describe('useDeleteChat', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockUseAuthStore.mockReturnValue({ data: { accessToken: 'test-token' } });
    });

    it('should call fetchDeleteChat on mutate', async () => {
        mockFetchDeleteChat.mockResolvedValue({});

        const { result } = renderHook(() => useDeleteChat({ chatId: 'chat-1' }), { wrapper: createWrapper() });

        await act(async () => {
            result.current.mutate();
        });

        expect(mockFetchDeleteChat).toHaveBeenCalledWith('chat-1', 'test-token');
    });
});
