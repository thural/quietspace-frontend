jest.mock('socket.io-client', () => ({
    io: jest.fn(),
}));

import { io } from 'socket.io-client';
import { createSocketClient, connectSocket, disconnectSocket } from '@/utils/socketUtils';
import type { Socket } from 'socket.io-client';

const mockIo = io as jest.Mock;

describe('socketUtils', () => {
    let mockSocket: jest.Mocked<Socket>;

    beforeEach(() => {
        mockSocket = {
            connected: false,
            connect: jest.fn(),
            disconnect: jest.fn(),
        } as unknown as jest.Mocked<Socket>;
        jest.clearAllMocks();
    });

    describe('createSocketClient', () => {
        it('should create socket client with default URL', () => {
            mockIo.mockReturnValue(mockSocket);
            const socket = createSocketClient('test-token');
            expect(mockIo).toHaveBeenCalledWith('http://localhost:8080/ws', {
                auth: { token: 'test-token' },
                transports: ['websocket', 'polling'],
                autoConnect: false,
                reconnection: true,
                reconnectionAttempts: 5,
                reconnectionDelay: 3000,
            });
            expect(socket).toBe(mockSocket);
        });

        it('should create socket client with custom URL', () => {
            mockIo.mockReturnValue(mockSocket);
            const socket = createSocketClient('token', 'ws://custom:9090');
            expect(mockIo).toHaveBeenCalledWith('ws://custom:9090', expect.any(Object));
            expect(socket).toBe(mockSocket);
        });
    });

    describe('connectSocket', () => {
        it('should connect when socket is not connected', () => {
            mockSocket.connected = false;
            connectSocket(mockSocket);
            expect(mockSocket.connect).toHaveBeenCalledTimes(1);
        });

        it('should not connect when socket is already connected', () => {
            mockSocket.connected = true;
            connectSocket(mockSocket);
            expect(mockSocket.connect).not.toHaveBeenCalled();
        });
    });

    describe('disconnectSocket', () => {
        it('should disconnect when socket is connected', () => {
            mockSocket.connected = true;
            disconnectSocket(mockSocket);
            expect(mockSocket.disconnect).toHaveBeenCalledTimes(1);
        });

        it('should not disconnect when socket is not connected', () => {
            mockSocket.connected = false;
            disconnectSocket(mockSocket);
            expect(mockSocket.disconnect).not.toHaveBeenCalled();
        });
    });
});
