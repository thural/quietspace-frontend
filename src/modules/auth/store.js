/**
 * Retrieves the refresh token from HttpOnly cookie (handled by browser automatically).
 * This function is kept for compatibility but throws an error to indicate
 * that tokens are no longer stored in localStorage.
 * @throws {Error} Always throws - tokens are now in HttpOnly cookies
 */
export const getRefreshToken = () => {
    throw new Error('Refresh token is stored in HttpOnly cookie, not accessible via JavaScript');
};

/**
 * Sets the refresh token - no-op with HttpOnly cookies (handled by server via Set-Cookie)
 * @param {string} token - The refresh token (ignored)
 */
export const setRefreshToken = (token) => {
    // No-op: refresh token is set via HttpOnly cookie by the server
};

/**
 * Retrieves the access token from HttpOnly cookie (handled by browser automatically).
 * @throws {Error} Always throws - tokens are now in HttpOnly cookies
 */
export const getAccessToken = () => {
    throw new Error('Access token is stored in HttpOnly cookie, not accessible via JavaScript');
};

/**
 * Sets the access token - no-op with HttpOnly cookies (handled by server via Set-Cookie)
 * @param {string} token - The access token (ignored)
 */
export const setAccessToken = (token) => {
    // No-op: access token is set via HttpOnly cookie by the server
};

/**
 * Clears the refresh token - no-op with HttpOnly cookies (cleared by server)
 */
export const clearRefreshToken = () => {
    // No-op: refresh token is cleared by server via Set-Cookie with expired date
};

/**
 * Clears the access token - no-op with HttpOnly cookies (cleared by server)
 */
export const clearAccessToken = () => {
    // No-op: access token is cleared by server via Set-Cookie with expired date
};

/**
 * Clears all auth tokens - no-op with HttpOnly cookies (cleared by server)
 */
export const clearAuthTokens = () => {
    // No-op: tokens are cleared by server via Set-Cookie with expired date
};