jest.mock('socket.io-client', () => ({
    io: jest.fn(),
    Socket: jest.fn(),
}));

jest.mock('@/utils/socketUtils', () => ({
    createSocketClient: jest.fn(),
    connectSocket: jest.fn(),
    disconnectSocket: jest.fn(),
}));

import { renderHook, act } from '@testing-library/react';
import { useSocketIOClient } from '@/services/socket/useSocketIOClient';
import { createSocketClient, connectSocket, disconnectSocket } from '@/utils/socketUtils';
import { useAuthStore } from '@/services/store/zustand';

const mockCreateSocketClient = createSocketClient as jest.Mock;
const mockConnectSocket = connectSocket as jest.Mock;
const mockDisconnectSocket = disconnectSocket as jest.Mock;

describe('useSocketIOClient', () => {
    let mockSocket: { on: jest.Mock; off: jest.Mock; emit: jest.Mock; connected: boolean };

    beforeEach(() => {
        jest.clearAllMocks();
        useAuthStore.setState({
            isAuthenticated: true,
            data: { id: '', message: '', accessToken: 'test-token', userId: 'u1' },
        });
        mockSocket = {
            on: jest.fn(),
            off: jest.fn(),
            emit: jest.fn(),
            connected: false,
        };
        mockCreateSocketClient.mockReturnValue(mockSocket);
    });

    it('should create socket when authenticated', () => {
        renderHook(() => useSocketIOClient());
        expect(mockCreateSocketClient).toHaveBeenCalledWith('test-token');
    });

    it('should connect socket on mount', () => {
        renderHook(() => useSocketIOClient());
        expect(mockConnectSocket).toHaveBeenCalledWith(mockSocket);
    });

    it('should set isConnected on connect event', () => {
        const { result } = renderHook(() => useSocketIOClient());
        const connectHandler = mockSocket.on.mock.calls.find(c => c[0] === 'connect')?.[1];

        act(() => { connectHandler(); });

        expect(result.current.isConnected).toBe(true);
    });

    it('should set isError on connect_error event', () => {
        const { result } = renderHook(() => useSocketIOClient());
        const errorHandler = mockSocket.on.mock.calls.find(c => c[0] === 'connect_error')?.[1];

        act(() => { errorHandler(new Error('connection refused')); });

        expect(result.current.isError).toBe(true);
        expect(result.current.error?.message).toBe('connection refused');
    });

    it('should disconnect on unmount', () => {
        const { unmount } = renderHook(() => useSocketIOClient());
        unmount();
        expect(mockDisconnectSocket).toHaveBeenCalledWith(mockSocket);
    });

    it('should emit via socket when connected', () => {
        mockSocket.connected = true;
        const { result } = renderHook(() => useSocketIOClient());

        const connectHandler = mockSocket.on.mock.calls.find(c => c[0] === 'connect')?.[1];
        act(() => { connectHandler(); });

        act(() => { result.current.emit('test_event', { data: 'test' }); });
        expect(mockSocket.emit).toHaveBeenCalledWith('test_event', { data: 'test' });
    });
});
