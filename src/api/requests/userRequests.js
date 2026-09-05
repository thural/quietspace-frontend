import {PHOTO_PATH, USER_PATH, USER_PROFILE_URL} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";


/**
 * Fetches the current user's profile.
 * @returns {Promise<object>} The user response
 */
export const fetchUser = async () => (
    await NetworkService.get(USER_PROFILE_URL)
);

/**
 * Fetches a user by ID.
 * @param {string|number} userId - The user ID
 * @returns {Promise<object>} The user response
 */
export const fetchUserById = async (userId) => (
    await NetworkService.get(USER_PATH + `/${userId}`)
);

/**
 * Searches users by username with pagination.
 * @param {string} queryText - The search query
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged users
 */
export const fetchUsersByQuery = async (queryText, pageParams) => (
    await NetworkService.get(USER_PATH + `/search?username=${queryText}` + (pageParams || ""))
);

/**
 * Toggles follow status for a user.
 * @param {string|number} userId - The user ID
 * @returns {Promise<any>} The toggle response
 */
export const fetchToggleFollow = async (userId) => (
    await NetworkService.post(USER_PATH + `/follow/${userId}/toggle-follow`)
);

/**
 * Fetches followers of a user with pagination.
 * @param {string|number} userId - The user ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged followers
 */
export const fetchFollowers = async (userId, pageParams) => (
    await NetworkService.get(USER_PATH + `/${userId}/followers` + (pageParams || ""))
);

/**
 * Fetches followings of a user with pagination.
 * @param {string|number} userId - The user ID
 * @param {string} [pageParams] - Optional pagination parameters
 * @returns {Promise<object>} The paged followings
 */
export const fetchFollowings = async (userId, pageParams) => (
    await NetworkService.get(USER_PATH + `/${userId}/followings` + (pageParams || ""))
);

/**
 * Saves profile settings.
 * @param {object} request - The profile settings request body
 * @returns {Promise<object>} The profile settings response
 */
export const fetchSaveSettings = async (request) => (
    await NetworkService.patch(USER_PROFILE_URL + "/settings", request)
);

/**
 * Removes a follower.
 * @param {string|number} userId - The user ID to remove
 * @returns {Promise<any>} The remove response
 */
export const fetchRemoveFollower = async (userId) => (
    await NetworkService.post(USER_PATH + `/followers/remove/${userId}`)
);

/**
 * Blocks a user by ID.
 * @param {string|number} userId - The user ID to block
 * @returns {Promise<any>} The block response
 */
export const fetchBlockUserById = async (userId) => (
    await NetworkService.post(USER_PROFILE_URL + `/block/${userId}`)
);

/**
 * Uploads a profile photo.
 * @param {FormData} body - The FormData containing the photo
 * @returns {Promise<string>} The photo URL
 */
export const fetchUploadPhoto = async (body) => (
    await NetworkService.post(PHOTO_PATH + "/profile", body, { headers: { 'Content-Type': 'multipart/form-data' } })
);

/**
 * Fetches a profile photo by user ID.
 * @param {string|number} userId - The user ID
 * @returns {Promise<string>} The photo URL
 */
export const fetchGetPhotoByUserId = async (userId) => (
    await NetworkService.get(PHOTO_PATH + `/profile/${userId}`)
);

/**
 * Deletes a profile photo by user ID.
 * @param {string|number} userId - The user ID
 * @returns {Promise<any>} The delete response
 */
export const fetchDeletePhotoByUserId = async (userId) => (
    await NetworkService.delete(PHOTO_PATH + `/profile/${userId}`)
);
