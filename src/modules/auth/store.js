/**
 * Retrieves the refresh token from localStorage.
 * @returns {string} The refresh token
 * @throws {Error} If the refresh token is not found
 */
export const getRefreshToken = () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) throw new Error('refreshToken is undefined');
    return refreshToken;
};

/**
 * Sets the refresh token in localStorage.
 * @param {string} token - The refresh token to store
 */
export const setRefreshToken = (token) => {
    localStorage.setItem('refreshToken', token);
};

/**
 * Retrieves the access token from localStorage.
 * @returns {string|null} The access token or null
 */
export const getAccessToken = () => {
    return localStorage.getItem('accessToken');
};

/**
 * Sets the access token in localStorage.
 * @param {string} token - The access token to store
 */
export const setAccessToken = (token) => {
    localStorage.setItem('accessToken', token);
};

/**
 * Clears the refresh token from localStorage.
 */
export const clearRefreshToken = () => {
    localStorage.removeItem('refreshToken');
};

/**
 * Clears the access token from localStorage.
 */
export const clearAccessToken = () => {
    localStorage.removeItem('accessToken');
};

/**
 * Clears all auth tokens from localStorage.
 */
export const clearAuthTokens = () => {
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('accessToken');
};