import { AuthRequestSchema, AuthResponseSchema, RefreshTokenResponseSchema, RegisterRequestSchema } from '@/api/schemas/zod/authZod';
import { ChatEventSchema, ChatListSchema, ChatResponseSchema, CreateChatSchema, MessageRequestSchema, MessageResponseSchema, MessagePageSchema } from '@/api/schemas/zod/chatZod';
import { CommentRequestSchema, CommentResponseSchema, PagedCommentSchema } from '@/api/schemas/zod/commentZod';
import { ResIdSchema, BaseSchema, JwtTokenSchema, FetchOptionsSchema } from '@/api/schemas/zod/commonZod';
import { CustomErrorSchema } from '@/api/schemas/zod/errorsZod';
import { NotificationEventSchema, NotificationResponseSchema, NotificationPageSchema } from '@/api/schemas/zod/notificationZod';
import { PhotoResponseSchema } from '@/api/schemas/zod/photoZod';
import { PostRequestSchema, PostResponseSchema, PostPageSchema, VoteBodySchema, PollResponseSchema, PollRequestSchema } from '@/api/schemas/zod/postZod';
import { ReactionRequestSchema, ReactionResponseSchema } from '@/api/schemas/zod/reactionZod';
import { UserResponseSchema, UserPageSchema, ProfileSettingsRequestSchema, ProfileSettingsResponseSchema, UserProfileResponseSchema } from '@/api/schemas/zod/userZod';
import { StompMessageSchema, BaseEventSchema } from '@/api/schemas/zod/websocket';

describe('Schema Validation', () => {
    describe('authZod', () => {
        it('AuthRequestSchema should validate valid auth request', () => {
            const result = AuthRequestSchema.safeParse({ email: 'test@example.com', password: 'secret123' });
            expect(result.success).toBe(true);
        });

        it('AuthRequestSchema should reject invalid email', () => {
            const result = AuthRequestSchema.safeParse({ email: 'not-an-email', password: 'secret123' });
            expect(result.success).toBe(false);
        });

        it('AuthResponseSchema should validate valid auth response', () => {
            const data = { id: '1', userId: '1', message: 'ok', accessToken: 'abc', refreshToken: 'def', createDate: '2024-01-01' };
            expect(AuthResponseSchema.safeParse(data).success).toBe(true);
        });

        it('RefreshTokenResponseSchema should validate', () => {
            const data = { id: '1', userId: '1', message: 'ok', accessToken: 'abc', createDate: '2024-01-01' };
            expect(RefreshTokenResponseSchema.safeParse(data).success).toBe(true);
        });

        it('RegisterRequestSchema should extend AuthRequestSchema with name fields', () => {
            const data = { email: 'test@example.com', password: 'secret123', username: 'testuser', firstname: 'Test', lastname: 'User' };
            expect(RegisterRequestSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('commonZod', () => {
        it('ResIdSchema should accept string and number', () => {
            expect(ResIdSchema.safeParse('abc').success).toBe(true);
            expect(ResIdSchema.safeParse(123).success).toBe(true);
            expect(ResIdSchema.safeParse(null).success).toBe(false);
        });

        it('BaseSchema should require id and createDate', () => {
            expect(BaseSchema.safeParse({ id: '1', createDate: '2024-01-01' }).success).toBe(true);
            expect(BaseSchema.safeParse({}).success).toBe(false);
        });

        it('JwtTokenSchema should be a string', () => {
            expect(JwtTokenSchema.safeParse('token').success).toBe(true);
            expect(JwtTokenSchema.safeParse(123).success).toBe(false);
        });

        it('FetchOptionsSchema should validate', () => {
            const data = { method: 'POST', headers: new Headers(), body: JSON.stringify({}) };
            expect(FetchOptionsSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('postZod', () => {
        it('PostRequestSchema should validate valid post request', () => {
            const data = { text: 'Hello world', userId: 1, poll: null };
            expect(PostRequestSchema.safeParse(data).success).toBe(true);
        });

        it('PostRequestSchema should accept optional title', () => {
            const data = { title: 'My Post', text: 'Hello world', userId: 1, poll: null };
            expect(PostRequestSchema.safeParse(data).success).toBe(true);
        });

        it('PostResponseSchema should validate full post response', () => {
            const data = {
                id: 1, userId: 1, username: 'testuser', title: 'Post', text: 'Content',
                poll: null, likeCount: 10, dislikeCount: 2, commentCount: 5,
                userReaction: { id: 1, contentId: 1, reactionType: 'LIKE', userId: 1, username: 'testuser' },
                createDate: '2024-01-01'
            };
            expect(PostResponseSchema.safeParse(data).success).toBe(true);
        });

        it('VoteBodySchema should validate', () => {
            const data = { userId: 1, postId: 1, option: 'Option A' };
            expect(VoteBodySchema.safeParse(data).success).toBe(true);
        });

        it('PollResponseSchema should validate', () => {
            const data = {
                id: 1, votedOption: 'A', voteCount: 10,
                options: [{ label: 'A', voteShare: '50' }], dueDate: null,
                createDate: '2024-01-01'
            };
            expect(PollResponseSchema.safeParse(data).success).toBe(true);
        });

        it('PollRequestSchema should validate', () => {
            const data = { dueDate: null, options: ['A', 'B'] };
            expect(PollRequestSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('commentZod', () => {
        it('CommentRequestSchema should validate', () => {
            const data = { postId: 1, userId: 1, text: 'Nice post!' };
            expect(CommentRequestSchema.safeParse(data).success).toBe(true);
        });

        it('CommentRequestSchema should accept optional parentId', () => {
            const data = { parentId: 1, postId: 1, userId: 1, text: 'Reply!' };
            expect(CommentRequestSchema.safeParse(data).success).toBe(true);
        });

        it('CommentResponseSchema should validate', () => {
            const data = {
                postId: 1, userId: 1, text: 'Comment', id: 1, username: 'user',
                likeCount: 0, replyCount: 0,
                userReaction: { id: 1, contentId: 1, reactionType: 'LIKE', userId: 1, username: 'user' },
                createDate: '2024-01-01'
            };
            expect(CommentResponseSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('userZod', () => {
        it('UserResponseSchema should validate', () => {
            const data = {
                id: 1, bio: '', role: 'USER', username: 'testuser', email: 'test@example.com',
                isPrivateAccount: false, isFollower: null, isFollowing: null,
                createDate: '2024-01-01'
            };
            expect(UserResponseSchema.safeParse(data).success).toBe(true);
        });

        it('ProfileSettingsRequestSchema should validate', () => {
            const data = {
                bio: 'About me', isPrivateAccount: true, isNotificationsMuted: false,
                isAllowPublicGroupChatInvite: true, isAllowPublicMessageRequests: true,
                isAllowPublicComments: true, isHideLikeCounts: false
            };
            expect(ProfileSettingsRequestSchema.safeParse(data).success).toBe(true);
        });

        it('ProfileSettingsResponseSchema should validate', () => {
            const data = {
                id: 1, blockedUserIds: [], bio: 'Bio', isPrivateAccount: false,
                isNotificationsMuted: false, isAllowPublicGroupChatInvite: true,
                isAllowPublicMessageRequests: true, isAllowPublicComments: true,
                isHideLikeCounts: false, createDate: '2024-01-01'
            };
            expect(ProfileSettingsResponseSchema.safeParse(data).success).toBe(true);
        });

        it('UserProfileResponseSchema should validate', () => {
            const data = {
                id: 1, bio: '', role: 'USER', username: 'testuser', email: 'test@example.com',
                isPrivateAccount: false,
                settings: {
                    id: 1, blockedUserIds: [], bio: 'Bio', isPrivateAccount: false,
                    isNotificationsMuted: false, isAllowPublicGroupChatInvite: true,
                    isAllowPublicMessageRequests: true, isAllowPublicComments: true,
                    isHideLikeCounts: false, createDate: '2024-01-01'
                },
                createDate: '2024-01-01'
            };
            expect(UserProfileResponseSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('chatZod', () => {
        it('MessageRequestSchema should validate', () => {
            const data = { chatId: 1, senderId: 1, recipientId: 2, text: 'Hello' };
            expect(MessageRequestSchema.safeParse(data).success).toBe(true);
        });

        it('MessageResponseSchema should validate', () => {
            const data = {
                chatId: 1, senderId: 1, recipientId: 2, text: 'Hello',
                id: 1, senderName: 'Alice', isSeen: false,
                createDate: '2024-01-01'
            };
            expect(MessageResponseSchema.safeParse(data).success).toBe(true);
        });

        it('ChatResponseSchema should validate', () => {
            const data = {
                id: 1, userIds: [1, 2], members: [
                    { id: 1, bio: '', role: 'USER', username: 'user1', email: 'a@b.com', isPrivateAccount: false, isFollower: null, isFollowing: null, createDate: '2024-01-01' }
                ],
                createDate: '2024-01-01'
            };
            expect(ChatResponseSchema.safeParse(data).success).toBe(true);
        });

        it('CreateChatSchema should require at least 2 userIds', () => {
            const valid = { isGroupChat: true, userIds: [1, 2], recipientId: 2, text: 'Hello' };
            expect(CreateChatSchema.safeParse(valid).success).toBe(true);

            const invalid = { isGroupChat: true, userIds: [1], recipientId: 2, text: 'Hello' };
            const result = CreateChatSchema.safeParse(invalid);
            expect(result.success).toBe(false);
        });

        it('ChatEventSchema should validate', () => {
            const data = { message: 'event', type: 'CONNECT', chatId: 1 };
            expect(ChatEventSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('reactionZod', () => {
        it('ReactionRequestSchema should validate', () => {
            const data = { userId: 1, contentId: 1, reactionType: 'LIKE', contentType: 'POST' };
            expect(ReactionRequestSchema.safeParse(data).success).toBe(true);
        });

        it('ReactionResponseSchema should validate', () => {
            const data = { id: 1, userId: 1, contentId: 1, reactionType: 'LIKE', username: 'user', createDate: '2024-01-01' };
            expect(ReactionResponseSchema.safeParse(data).success).toBe(true);
        });

        it('ReactionRequestSchema should reject invalid reaction type', () => {
            const data = { userId: 1, contentId: 1, reactionType: 'INVALID', contentType: 'POST' };
            expect(ReactionRequestSchema.safeParse(data).success).toBe(false);
        });
    });

    describe('notificationZod', () => {
        it('NotificationResponseSchema should validate', () => {
            const data = { id: 1, actorId: 1, contentId: 2, isSeen: false, username: 'user', type: 'FOLLOW_REQUEST', createDate: '2024-01-01' };
            expect(NotificationResponseSchema.safeParse(data).success).toBe(true);
        });

        it('NotificationEventSchema should validate', () => {
            const data = { type: 'CONNECT', actorId: 1, notificationId: 1, recipientId: 2 };
            expect(NotificationEventSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('photoZod', () => {
        it('PhotoResponseSchema should validate', () => {
            const data = { id: 1, name: 'photo.jpg', type: 'image/png', data: 'base64data', createDate: '2024-01-01' };
            expect(PhotoResponseSchema.safeParse(data).success).toBe(true);
        });
    });

    describe('errorsZod', () => {
        it('CustomErrorSchema should validate', () => {
            const error = new Error('Something went wrong');
            error.name = 'CustomError';
            Object.assign(error, { statusCode: 404 });
            expect(CustomErrorSchema.safeParse(error).success).toBe(true);
        });

        it('CustomErrorSchema should accept missing statusCode', () => {
            const error = new Error('Something went wrong');
            error.name = 'Error';
            expect(CustomErrorSchema.safeParse(error).success).toBe(true);
        });
    });

    describe('websocketZod', () => {
        it('StompMessageSchema should validate', () => {
            const data = { headers: {}, body: '{"key":"value"}' };
            expect(StompMessageSchema.safeParse(data).success).toBe(true);
        });

        it('BaseEventSchema should validate', () => {
            const data = { type: 'CONNECT' };
            expect(BaseEventSchema.safeParse(data).success).toBe(true);
        });

        it('BaseEventSchema should accept optional fields', () => {
            const data = { type: 'CONNECT', message: 'hello', eventBody: { key: 'value' } };
            expect(BaseEventSchema.safeParse(data).success).toBe(true);
        });
    });
});
