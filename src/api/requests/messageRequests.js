import {MESSAGE_PATH} from "@/constants/apiPath";
import apiClient from "../client";


/**
 * Fetches messages for a chat with pagination.
 * @param {string|number} chatId - The chat ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged messages
 */
export const fetchMessages = async (chatId, pageParams) => (
    await apiClient.get(MESSAGE_PATH + `/chat/${chatId}` + (pageParams || ""))
);

/**
 * Creates a new message.
 * @param {object} body - The message request body
 * @returns {Promise<object>} The created message response
 */
export const fetchCreateMessage = async (body) => (
    await apiClient.post(MESSAGE_PATH, body)
);

/**
 * Deletes a message.
 * @param {string|number} messageId - The message ID
 * @returns {Promise<any>} The delete response
 */
export const fetchDeleteMessage = async (messageId) => (
    await apiClient.delete(MESSAGE_PATH + `/${messageId}`)
);

/**
 * Fetches a message by ID within a chat.
 * @param {string|number} chatId - The chat ID
 * @param {string|number} messageId - The message ID
 * @returns {Promise<object>} The message response
 */
export const fetchMessageById = async (chatId, messageId) => (
    await apiClient.get(MESSAGE_PATH + `/chat/${chatId}/message/${messageId}`)
);
