import {NotificationType} from "@/api/schemas/notification";

/**
 * Generates a notification text based on the notification type.
 * @param {string} type - The notification type
 * @returns {string} The notification text
 */
export const genNotificationText = (type) => {
    const {
        COMMENT_REACTION,
        COMMENT_REPLY,
        POST_REACTION,
        COMMENT,
        REPOST,
        MENTION
    } = NotificationType;

    switch (type) {
        case POST_REACTION:
            return "reacted to your post";
        case COMMENT:
            return "commented on your post";
        case REPOST:
            return "reposted your post";
        case COMMENT_REPLY:
            return "replied to your comment";
        case COMMENT_REACTION:
            return "reacted to your comment";
        case MENTION:
            return "mentioned you";
        default:
            return "invalid notification type";
    }
};

/**
 * @typedef {"all"|"requests"|"replies"|"reposts"|"mentions"} Category
 */

const noFilter = () => true;

const repostFilter = (n) => n.type === NotificationType.REPOST;

const mentionFilter = (n) => n.type === NotificationType.MENTION;

const requestFilter = (n) => n.type === NotificationType.FOLLOW_REQUEST;

const replyFilter = (n) =>
    n.type === NotificationType.COMMENT_REPLY || n.type === NotificationType.COMMENT;

/**
 * Picks the appropriate notification filter based on the specified category.
 * @param {Category} category - The filter category
 * @returns {function} The filter function
 */
export const pickNotificationFilter = (category) => {
    switch (category) {
        case "all": return noFilter;
        case "replies": return replyFilter;
        case "reposts": return repostFilter;
        case "requests": return requestFilter;
        case "mentions": return mentionFilter;
    }
};
