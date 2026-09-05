import {isComment, isRepost, isUserProfile} from '@/modules/utils/type';

const sampleReaction = {
    userId: 1,
    contentId: 1,
    reactionType: 'LIKE',
    id: 1,
    username: 'user'
};

describe('typeUtils', () => {
    describe('isComment', () => {
        it('should return true if the object has replyCount property', () => {
            const comment = {
                id: 1,
                postId: 1,
                userId: 1,
                username: 'user',
                text: 'Sample text',
                likeCount: 10,
                replyCount: 5,
                userReaction: sampleReaction
            };
            expect(isComment(comment)).toBe(true);
        });

        it('should return false if the object does not have replyCount property', () => {
            const post = {
                id: 1,
                userId: 1,
                username: 'user',
                title: 'title',
                text: 'text',
                poll: null,
                likeCount: 10,
                dislikeCount: 0,
                commentCount: 5,
                userReaction: sampleReaction
            };
            expect(isComment(post)).toBe(false);
        });
    });

    describe('isUserProfile', () => {
        it('should return true if the object has settings property', () => {
            const userProfile = {
                id: 1,
                bio: 'bio',
                role: 'role',
                username: 'username',
                email: 'email@example.com',
                isPrivateAccount: false,
                settings: {
                    id: 1,
                    blockedUserIds: [],
                    bio: 'bio',
                    isPrivateAccount: false,
                    isNotificationsMuted: false,
                    isAllowPublicGroupChatInvite: true,
                    isAllowPublicMessageRequests: true,
                    isAllowPublicComments: true,
                    isHideLikeCounts: false
                }
            };
            expect(isUserProfile(userProfile)).toBe(true);
        });

        it('should return false if the object does not have settings property', () => {
            const user = {
                id: 1,
                bio: 'bio',
                role: 'role',
                username: 'username',
                email: 'email@example.com',
                isPrivateAccount: false,
                isFollower: null,
                isFollowing: null
            };
            expect(isUserProfile(user)).toBe(false);
        });
    });

    describe('isRepost', () => {
        it('should return true if the object has isRepost=true property', () => {
            const repost = {
                id: 1,
                text: 'text',
                userId: 1,
                parentId: 2,
                username: 'username',
                isRepost: true
            };
            expect(isRepost(repost)).toBe(true);
        });

        it('should return false if the object is not a repost', () => {
            const post = {
                id: 1,
                userId: 1,
                username: 'user',
                title: 'title',
                text: 'text',
                poll: null,
                likeCount: 10,
                dislikeCount: 0,
                commentCount: 5,
                userReaction: sampleReaction
            };
            expect(isRepost(post)).toBe(false);
        });
    });
});
