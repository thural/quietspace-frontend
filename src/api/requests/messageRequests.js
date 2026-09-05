import {MESSAGE_PATH} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";


/**
 * Fetches messages for a chat with pagination.
 * @param {string|number} chatId - The chat ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged messages
 */
export const fetchMessages = async (chatId, pageParams) => (
    await NetworkService.get(MESSAGE_PATH + `/chat/${chatId}` + (pageParams || ""))
);

/**
 * Creates a new message.
 * @param {object} body - The message request body
 * @returns {Promise<object>} The created message response
 */
export const fetchCreateMessage = async (body) => (
    await NetworkService.post(MESSAGE_PATH, body)
);

/**
 * Deletes a message.
 * @param {string|number} messageId - The message ID
 * @returns {Promise<any>} The delete response
 */
export const fetchDeleteMessage = async (messageId) => (
    await NetworkService.delete(MESSAGE_PATH + `/${messageId}`)
);

/**
 * Fetches a message by ID within a chat.
 * @param {string|number} chatId - The chat ID
 * @param {string|number} messageId - The message ID
 * @returns {Promise<object>} The message response
 */
export const fetchMessageById = async (chatId, messageId) => (
    await NetworkService.get(MESSAGE_PATH + `/chat/${chatId}/message/${messageId}`)
);
