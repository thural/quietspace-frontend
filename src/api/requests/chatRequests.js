import {CHAT_PATH, CHAT_PATH_BY_MEMBER} from "@/constants/apiPath.ts";
import apiClient from "../client";


/**
 * Fetches chats by user ID.
 * @param {string|number} userId - The user ID
 * @returns {Promise<object>} The chat list
 */
export const fetchChatByUserId = async (userId) => (
    await apiClient.get(CHAT_PATH_BY_MEMBER + `/${userId}`)
);

/**
 * Fetches a chat by its ID.
 * @param {string|number} chatId - The chat ID
 * @returns {Promise<object>} The chat response
 */
export const fetchChatById = async (chatId) => (
    await apiClient.get(CHAT_PATH + `/${chatId}`)
);

/**
 * Creates a new chat.
 * @param {object} body - The create chat request body
 * @returns {Promise<object>} The created chat response
 */
export const fetchCreateChat = async (body) => (
    await apiClient.post(CHAT_PATH, body)
);

/**
 * Adds a member to a chat.
 * @param {string|number} chatId - The chat ID
 * @param {string|number} userId - The user ID to add
 * @returns {Promise<object>} The user response
 */
export const fetchAddMemberWithId = async (chatId, userId) => (
    await apiClient.patch(CHAT_PATH + `/${chatId}/members/add/${userId}`)
);

/**
 * Removes a member from a chat.
 * @param {string|number} chatId - The chat ID
 * @param {string|number} userId - The user ID to remove
 * @returns {Promise<object>} The user response
 */
export const fetchPopMemberWithId = async (chatId, userId) => (
    await apiClient.patch(CHAT_PATH + `/${chatId}/members/remove/${userId}`)
);

/**
 * Deletes a chat.
 * @param {string|number} chatId - The chat ID
 * @returns {Promise<any>} The delete response
 */
export const fetchDeleteChat = async (chatId) => (
    await apiClient.delete(CHAT_PATH + `/${chatId}`)
);
