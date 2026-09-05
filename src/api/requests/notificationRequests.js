import {NOTIFICATION_PATH} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";


/**
 * Fetches notifications with pagination.
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged notifications
 */
export const fetchNotifications = async (pageParams) => (
    await NetworkService.get(NOTIFICATION_PATH + (pageParams || ""))
);

/**
 * Fetches notifications filtered by reaction type with pagination.
 * @param {string} type - The reaction type
 * @param {string} pageParams - Pagination parameters
 * @returns {Promise<object>} The paged notifications
 */
export const fetchNotificationsByType = async (type, pageParams) => (
    await NetworkService.get(NOTIFICATION_PATH + `/type/${type}` + (pageParams || ""))
);

/**
 * Fetches the count of pending notifications.
 * @returns {Promise<number>} The count of pending notifications
 */
export const fetchCountOfPendingNotifications = async () => (
    await NetworkService.get(NOTIFICATION_PATH + "/count-pending")
);

/**
 * Marks a notification as seen.
 * @param {string|number} contentId - The content ID
 * @returns {Promise<object>} The notification response
 */
export const fetchSeenNotification = async (contentId) => (
    await NetworkService.post(NOTIFICATION_PATH + `/seen/${contentId}`)
);

/**
 * Processes a notification.
 * @param {string} type - The notification type
 * @param {string|number} contentId - The content ID
 * @returns {Promise<any>} The process response
 */
export const fetchProcessNotification = async (type, contentId) => (
    await NetworkService.post(NOTIFICATION_PATH + `/process`, null, { params: { type, contentId } })
);

/**
 * Processes a reaction notification.
 * @param {string} type - The reaction type
 * @param {string|number} contentId - The content ID
 * @returns {Promise<any>} The process response
 */
export const fetchProcessReactionNotification = async (type, contentId) => (
    await NetworkService.post(NOTIFICATION_PATH + `/process-reaction`, null, { params: { type, contentId } })
);
