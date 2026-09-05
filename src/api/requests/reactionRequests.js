import {REACTION_PATH} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";


/**
 * Fetches reactions by content ID and type with pagination.
 * @param {string|number} contentId - The content ID
 * @param {string} contentType - The content type
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The reactions and page info
 */
export const fetchGetReactionsByContent = async (contentId, contentType, pageParams) => (
    await NetworkService.get(REACTION_PATH + `/content`, { params: { contentId, contentType, ... (pageParams ? { pageParams } : {}) } })
);

/**
 * Fetches the count of reactions for a content item.
 * @param {string|number} contentId - The content ID
 * @param {string} type - The reaction type
 * @returns {Promise<number>} The reaction count
 */
export const fetchCountReactions = async (contentId, type) => (
    await NetworkService.get(REACTION_PATH + `/count`, { params: { contentId, type } })
);

/**
 * Fetches reactions by user ID and content type with pagination.
 * @param {string|number} userId - The user ID
 * @param {string} contentType - The content type
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The reactions and page info
 */
export const fetchGetReactionsByUser = async (userId, contentType, pageParams) => (
    await NetworkService.get(REACTION_PATH + `/user`, { params: { userId, contentType, ... (pageParams ? { pageParams } : {}) } })
);
