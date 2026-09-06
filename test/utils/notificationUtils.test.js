import {genNotificationText, pickNotificationFilter} from '@/modules/utils/notification';

const NotificationType = Object.freeze({
    COMMENT_REACTION: 'COMMENT_REACTION',
    COMMENT_REPLY: 'COMMENT_REPLY',
    POST_REACTION: 'POST_REACTION',
    COMMENT: 'COMMENT',
    REPOST: 'REPOST',
    MENTION: 'MENTION',
    FOLLOW_REQUEST: 'FOLLOW_REQUEST',
});

const NotificationCategory = Object.freeze({
    ALL: 'all',
    REQUESTS: 'requests',
    REPLIES: 'replies',
    REPOSTS: 'reposts',
    MENTIONS: 'mentions',
});

describe('notificationUtils', () => {
    describe('genNotificationText', () => {
        it('should return correct notification text for POST_REACTION', () => {
            expect(genNotificationText(NotificationType.POST_REACTION)).toBe("reacted to your post");
        });

        it('should return correct notification text for COMMENT', () => {
            expect(genNotificationText(NotificationType.COMMENT)).toBe("commented on your post");
        });

        it('should return correct notification text for REPOST', () => {
            expect(genNotificationText(NotificationType.REPOST)).toBe("reposted your post");
        });

        it('should return correct notification text for COMMENT_REPLY', () => {
            expect(genNotificationText(NotificationType.COMMENT_REPLY)).toBe("replied to your comment");
        });

        it('should return correct notification text for COMMENT_REACTION', () => {
            expect(genNotificationText(NotificationType.COMMENT_REACTION)).toBe("reacted to your comment");
        });

        it('should return correct notification text for MENTION', () => {
            expect(genNotificationText(NotificationType.MENTION)).toBe("mentioned you");
        });

        it('should return "invalid notification type" for an unknown type', () => {
            expect(genNotificationText("UNKNOWN_TYPE")).toBe("invalid notification type");
        });
    });

    describe('pickNotificationFilter', () => {
        const notifications = [
            { type: NotificationType.FOLLOW_REQUEST, id: 1, actorId: 2, contentId: 3, isSeen: false, username: "user1" },
            { type: NotificationType.REPOST, id: 2, actorId: 3, contentId: 4, isSeen: true, username: "user2" },
            { type: NotificationType.MENTION, id: 3, actorId: 4, contentId: 5, isSeen: false, username: "user3" },
            { type: NotificationType.COMMENT, id: 4, actorId: 5, contentId: 6, isSeen: true, username: "user4" },
        ];

        it('should return all notifications for "all" category', () => {
            const filter = pickNotificationFilter("all", NotificationType, NotificationCategory);
            expect(notifications.filter(filter)).toEqual(notifications);
        });

        it('should return only repost notifications for "reposts" category', () => {
            const filter = pickNotificationFilter("reposts", NotificationType, NotificationCategory);
            expect(notifications.filter(filter)).toEqual([notifications[1]]);
        });

        it('should return only mention notifications for "mentions" category', () => {
            const filter = pickNotificationFilter("mentions", NotificationType, NotificationCategory);
            expect(notifications.filter(filter)).toEqual([notifications[2]]);
        });

        it('should return only follow request notifications for "requests" category', () => {
            const filter = pickNotificationFilter("requests", NotificationType, NotificationCategory);
            expect(notifications.filter(filter)).toEqual([notifications[0]]);
        });

        it('should return only reply notifications for "replies" category', () => {
            const replyNotification = { type: NotificationType.COMMENT_REPLY, id: 5, actorId: 6, contentId: 7, isSeen: true, username: "user5" };
            notifications.push(replyNotification);
            const filter = pickNotificationFilter("replies", NotificationType, NotificationCategory);
            expect(notifications.filter(filter)).toEqual([notifications[3], replyNotification]);
        });
    });
});
