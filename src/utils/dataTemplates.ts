/**
 * Creates an initial page object with the specified page size and content.
 * @param {number} pageSize - The size of each page
 * @param {Array} content - The initial content array
 * @returns {object} A page object with content and pagination info
 */
export const getInitPageObject = (pageSize, content) => {
    return {
        "content": content,
        "page": {
            "number": 0,
            "size": pageSize,
            "totalElements": 1,
            "totalPages": 1
        }
    }
}

/**
 * Creates an initial infinite pages object for infinite scroll.
 * @param {number} pageSize - The size of each page
 * @param {Array} content - The initial content array
 * @returns {object} An infinite pages object with pages and pageParams
 */
export const getInitInfinitePagesObject = (pageSize, content) => {
    const pageObject = getInitPageObject(pageSize, content);

    return {
        "pages": [pageObject],
        "pageParams": [0, pageSize]
    }
}

export const PRIVACY_DESCRIPTION = (
    "When your account is public, your profile and posts can be seen by anyone, When your account is private, only your followers can see your content, including your followers and following lists. Your profile info, like your profile picture and username, is visible to everyone"
);
