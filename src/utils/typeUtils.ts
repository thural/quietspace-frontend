/**
 * Type guard to determine if an object is a CommentResponse.
 * @param {object} object - The object to check
 * @returns {boolean} True if the object has a replyCount property
 */
export const isComment = (object) => {
    return "replyCount" in object;
}

/**
 * Type guard to determine if an object is a UserProfileResponse.
 * @param {object} object - The object to check
 * @returns {boolean} True if the object has a settings property
 */
export const isUserProfile = (object) => {
    return "settings" in object;
}

/**
 * Type guard to determine if an object is a RepostResponse.
 * @param {object} object - The object to check
 * @returns {boolean} True if the object is a repost
 */
export const isRepost = (object) => {
    return "isRepost" in object && object.isRepost === true;
}
