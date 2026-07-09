jest.mock('socket.io-client', () => ({
    io: jest.fn(),
}));

jest.mock('@/api/queries/userQueries', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@/api/queries/chatQueries', () => ({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('@/services/hook/chat/chatHandler', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import { renderHook } from '@testing-library/react';
import useChatSocket from '@/services/socket/useChatSocket';
import useUserQueries from '@/api/queries/userQueries';
import chatHandler from '@/services/hook/chat/chatHandler';
import { useSocketStore } from '@/services/store/zustand';

const mockUseUserQueries = useUserQueries as jest.Mock;
const mockChatHandler = chatHandler as jest.Mock;

describe('useChatSocket', () => {
    const mockOn = jest.fn();
    const mockOff = jest.fn();
    const mockEmit = jest.fn();

    const handlerMethods = {
        hadnleRecievedMessage: jest.fn(),
        handleChatException: jest.fn(),
        handleLeftChat: jest.fn(),
        handleOnlineUser: jest.fn(),
        handleDeleteMessage: jest.fn(),
        handleSeenMessage: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
        mockUseUserQueries.mockReturnValue({
            getSignedUser: jest.fn().mockReturnValue({ id: 'user-1' }),
        });
        mockChatHandler.mockReturnValue(handlerMethods);
        // Keep isConnected false to prevent useEffect infinite loop
        useSocketStore.setState({
            clientContext: {
                socket: { on: mockOn, off: mockOff },
                isConnected: false,
                on: mockOn,
                off: mockOff,
                emit: mockEmit,
                isConnecting: false,
                isError: false,
                error: null,
                connect: jest.fn(),
                disconnect: jest.fn(),
            },
        });
    });

    it('should not subscribe when not connected', () => {
        renderHook(() => useChatSocket());
        expect(mockOn).not.toHaveBeenCalled();
    });

    it('should return clientMethods', () => {
        const { result } = renderHook(() => useChatSocket());

        expect(result.current.sendChatMessage).toBeDefined();
        expect(result.current.deleteChatMessage).toBeDefined();
        expect(result.current.setMessageSeen).toBeDefined();
        expect(result.current.isClientConnected).toBe(false);
    });

    it('should emit send_message on sendChatMessage', () => {
        const { result } = renderHook(() => useChatSocket());

        result.current.sendChatMessage({ recipientId: 'user-2', text: 'hello' });

        expect(mockEmit).toHaveBeenCalledWith('send_message', { recipientId: 'user-2', text: 'hello' });
    });

    it('should emit delete_message on deleteChatMessage', () => {
        const { result } = renderHook(() => useChatSocket());

        result.current.deleteChatMessage('msg-1');

        expect(mockEmit).toHaveBeenCalledWith('delete_message', { message_id: 'msg-1', user_id: 'user-1' });
    });

    it('should emit seen_message on setMessageSeen', () => {
        const { result } = renderHook(() => useChatSocket());

        result.current.setMessageSeen('msg-1');

        expect(mockEmit).toHaveBeenCalledWith('seen_message', { message_id: 'msg-1', user_id: 'user-1' });
    });
});
