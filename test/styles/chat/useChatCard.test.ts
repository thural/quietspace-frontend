import { renderHook } from '@testing-library/react';
import useChatCard from '@/styles/chat/useChatCard';
import { ChatResponse } from '@/api/schemas/inferred/chat';
import { UserResponse } from '@/api/schemas/inferred/user';

const mockNavigate = jest.fn();
const mockGetSignedUserElseThrow = jest.fn();

jest.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate,
}));

jest.mock('@/api/queries/userQueries', () => {
    return jest.fn().mockImplementation(() => ({
        getSignedUserElseThrow: mockGetSignedUserElseThrow,
    }));
});

describe('useChatCard', () => {
    const signedUser: UserResponse = {
        id: 1,
        bio: 'bio',
        role: 'USER',
        username: 'signeduser',
        email: 'signed@example.com',
        isPrivateAccount: false,
        isFollower: null,
        isFollowing: null,
    };

    const otherUser: UserResponse = {
        id: 2,
        bio: 'other bio',
        role: 'USER',
        username: 'otheruser',
        email: 'other@example.com',
        isPrivateAccount: false,
        isFollower: null,
        isFollowing: null,
    };

    beforeEach(() => {
        jest.clearAllMocks();
        mockGetSignedUserElseThrow.mockReturnValue(signedUser);
    });

    it('should identify the contact as the non-signed user', () => {
        const chat: ChatResponse = {
            id: 1,
            userIds: [1, 2],
            members: [signedUser, otherUser],
        };

        const { result } = renderHook(() => useChatCard(chat));
        expect(result.current.contactId).toBe(2);
        expect(result.current.username).toBe('otheruser');
    });

    it('should handle group chat with multiple members', () => {
        const chat: ChatResponse = {
            id: 1,
            userIds: [1, 2, 3],
            members: [
                signedUser,
                otherUser,
                { ...otherUser, id: 3, username: 'thirduser' },
            ],
        };

        const { result } = renderHook(() => useChatCard(chat));
        expect(result.current.contactId).toBe(2);
    });

    it('should set isNotseen when message is unread and from other user', () => {
        const chat: ChatResponse = {
            id: 1,
            userIds: [1, 2],
            members: [signedUser, otherUser],
            recentMessage: {
                id: 1,
                chatId: 1,
                senderId: 2,
                recipientId: 1,
                text: 'Hello',
                senderName: 'otheruser',
                isSeen: false,
            },
        };

        const { result } = renderHook(() => useChatCard(chat));
        expect(result.current.appliedStyle).toEqual({ fontWeight: 500 });
    });

    it('should not mark as unseen when message is from signed user', () => {
        const chat: ChatResponse = {
            id: 1,
            userIds: [1, 2],
            members: [signedUser, otherUser],
            recentMessage: {
                id: 1,
                chatId: 1,
                senderId: 1,
                recipientId: 2,
                text: 'Hello',
                senderName: 'signeduser',
                isSeen: false,
            },
        };

        const { result } = renderHook(() => useChatCard(chat));
        expect(result.current.appliedStyle).toEqual({});
    });

    it('should not mark as unseen when message is already seen', () => {
        const chat: ChatResponse = {
            id: 1,
            userIds: [1, 2],
            members: [signedUser, otherUser],
            recentMessage: {
                id: 1,
                chatId: 1,
                senderId: 2,
                recipientId: 1,
                text: 'Hello',
                senderName: 'otheruser',
                isSeen: true,
            },
        };

        const { result } = renderHook(() => useChatCard(chat));
        expect(result.current.appliedStyle).toEqual({});
    });

    it('should use "chat is empty" text when no recent message', () => {
        const chat: ChatResponse = {
            id: 1,
            userIds: [1, 2],
            members: [signedUser, otherUser],
        };

        const { result } = renderHook(() => useChatCard(chat));
        expect(result.current.recentText).toBe('chat is empty');
    });

    it('should handle shared post prefix', () => {
        const chat: ChatResponse = {
            id: 1,
            userIds: [1, 2],
            members: [signedUser, otherUser],
            recentMessage: {
                id: 1,
                chatId: 1,
                senderId: 2,
                recipientId: 1,
                text: '##MP##some-post-id',
                senderName: 'otheruser',
                isSeen: false,
            },
        };

        const { result } = renderHook(() => useChatCard(chat));
        expect(result.current.recentText).toBe('shared a post');
    });

    it('should navigate to chat on handleClick', () => {
        const chat: ChatResponse = {
            id: 42,
            userIds: [1, 2],
            members: [signedUser, otherUser],
        };

        const { result } = renderHook(() => useChatCard(chat));
        result.current.handleClick();

        expect(mockNavigate).toHaveBeenCalledWith('/chat/42');
    });
});
