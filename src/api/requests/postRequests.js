import {POST_URL, REACTION_PATH} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";


/**
 * Fetches posts with pagination.
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged posts
 */
export const fetchPosts = async (pageParams) => (
    await NetworkService.get(POST_URL + (pageParams || ""))
);

/**
 * Fetches a post by its ID.
 * @param {string|number} postId - The post ID
 * @returns {Promise<object>} The post response
 */
export const fetchPostById = async (postId) => (
    await NetworkService.get(POST_URL + `/${postId}`)
);

/**
 * Fetches saved posts for the current user with pagination.
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged saved posts
 */
export const fetchSavedPostsByUser = async (pageParams) => (
    await NetworkService.get(POST_URL + "/saved" + (pageParams || ""))
);

/**
 * Fetches posts by user ID with pagination.
 * @param {string|number} userId - The user ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged posts
 */
export const fetchPostsByUserId = async (userId, pageParams) => (
    await NetworkService.get(POST_URL + `/user/${userId}` + (pageParams || ""))
);

/**
 * Searches posts by query text with pagination.
 * @param {string} queryText - The search query
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged posts
 */
export const fetchPostQuery = async (queryText, pageParams) => (
    await NetworkService.get(POST_URL + `/search?query=${queryText}` + (pageParams || ""))
);

/**
 * Creates a repost.
 * @param {object} body - The repost request body
 * @returns {Promise<object>} The repost response
 */
export const fetchCreateRepost = async (body) => (
    await NetworkService.post(POST_URL + "/repost", body)
);

/**
 * Creates a new post, converting to FormData if not already.
 * @param {object|FormData} body - The post request body or FormData
 * @returns {Promise<object>} The created post response
 */
export const fetchCreatePost = async (body) => {
    let requestBody = body;
    if (!(body instanceof FormData)) {
        const formData = new FormData();
        formData.append('post', new Blob([JSON.stringify(body)], { type: 'application/json' }));
        requestBody = formData;
    }
    return await NetworkService.post(POST_URL, requestBody);
};

/**
 * Fetches replied posts by user ID with pagination.
 * @param {string|number} userId - The user ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged posts
 */
export const fetchRepliedPostsByUserId = async (userId, pageParams) => (
    await NetworkService.get(POST_URL + `/user/${userId}/commented` + (pageParams || ""))
);

/**
 * Edits a post.
 * @param {object} body - The updated post body
 * @param {string|number} postId - The post ID
 * @returns {Promise<object>} The updated post response
 */
export const fetchEditPost = async (body, postId) => (
    await NetworkService.put(POST_URL + `/${postId}`, body)
);

/**
 * Deletes a post.
 * @param {string|number} postId - The post ID
 * @returns {Promise<any>} The delete response
 */
export const fetchDeletePost = async (postId) => (
    await NetworkService.delete(POST_URL + `/${postId}`)
);

/**
 * Toggles a reaction on a post.
 * @param {object} reaction - The reaction request body
 * @returns {Promise<any>} The reaction response
 */
export const fetchReaction = async (reaction) => (
    await NetworkService.post(REACTION_PATH + "/toggle-reaction", reaction)
);

/**
 * Votes on a poll.
 * @param {object} vote - The vote body
 * @returns {Promise<any>} The vote response
 */
export const fetchVotePoll = async (vote) => (
    await NetworkService.post(POST_URL + "/vote-poll", vote)
);

/**
 * Saves or unsaves a post.
 * @param {string|number} postId - The post ID
 * @returns {Promise<any>} The save response
 */
export const fetchSavePost = async (postId) => (
    await NetworkService.patch(POST_URL + `/saved/${postId}`)
);
