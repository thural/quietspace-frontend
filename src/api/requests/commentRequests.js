import {COMMENT_PATH} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";


/**
 * Creates a new comment.
 * @param {object} body - The comment request body
 * @returns {Promise<object>} The created comment response
 */
export const fetchCreateComment = async (body) => (
    await NetworkService.post(COMMENT_PATH, body)
);

/**
 * Deletes a comment.
 * @param {string|number} commentId - The comment ID
 * @returns {Promise<any>} The delete response
 */
export const fetchDeleteComment = async (commentId) => (
    await NetworkService.delete(COMMENT_PATH + `/${commentId}`)
);

/**
 * Fetches comments by post ID with pagination.
 * @param {string|number} postId - The post ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged comments
 */
export const fetchCommentsByPostId = async (postId, pageParams) => (
    await NetworkService.get(COMMENT_PATH + `/post/${postId}` + (pageParams || ""))
);

/**
 * Fetches the latest comment by a user on a post.
 * @param {string|number} userId - The user ID
 * @param {string|number} postId - The post ID
 * @returns {Promise<object>} The latest comment response
 */
export const fetchLatestComment = async (userId, postId) => (
    await NetworkService.get(COMMENT_PATH + `/user/${userId}/post/${postId}/latest`)
);

/**
 * Fetches a comment by its ID.
 * @param {string|number} commentId - The comment ID
 * @returns {Promise<object>} The comment response
 */
export const fetchCommentById = async (commentId) => (
    await NetworkService.get(COMMENT_PATH + `/${commentId}`)
);

/**
 * Fetches replies to a comment with pagination.
 * @param {string|number} commentId - The comment ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged replies
 */
export const fetchCommentReplies = async (commentId, pageParams) => (
    await NetworkService.get(COMMENT_PATH + `/${commentId}/replies` + (pageParams || ""))
);

/**
 * Fetches comments by user ID with pagination.
 * @param {string|number} userId - The user ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged comments
 */
export const fetchCommentsByUserId = async (userId, pageParams) => (
    await NetworkService.get(COMMENT_PATH + `/user/${userId}` + (pageParams || ""))
);

/**
 * Updates a comment.
 * @param {string|number} commentId - The comment ID
 * @param {object} body - The updated comment body
 * @returns {Promise<object>} The updated comment response
 */
export const fetchUpdateComment = async (commentId, body) => (
    await NetworkService.put(COMMENT_PATH + `/${commentId}`, body)
);
