/**
 * Type guard to determine if an object is a CommentResponse.
 * @param {object} object - The object to check
 * @returns {boolean} True if the object has a replyCount property
 */
export function isComment(object) {
  return "replyCount" in object;
}

/**
 * Type guard to determine if an object is a UserProfileResponse.
 * @param {object} object - The object to check
 * @returns {boolean} True if the object has a settings property
 */
export function isUserProfile(object) {
  return "settings" in object;
}

/**
 * Type guard to determine if an object is a RepostResponse.
 * @param {object} object - The object to check
 * @returns {boolean} True if the object is a repost
 */
export function isRepost(object) {
  return "isRepost" in object && object.isRepost === true;
}