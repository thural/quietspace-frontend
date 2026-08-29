/**
 * Retrieves the refresh token from local storage.
 * @returns {string} The refresh token stored in local storage.
 * @throws {Error} Throws an error if the refresh token is not found.
 */
export const getRefreshToken = () => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) throw new Error("refreshToken is undefined");
    return refreshToken;
}

/**
 * Clears the refresh token from local storage.
 */
export const clearRefreshToken = () => {
    localStorage.removeItem("refreshToken");
}

/**
 * Clears the access token from local storage.
 */
export const clearAccessToken = () => {
    localStorage.removeItem("accessToken");
}

/**
 * Clears both the refresh and access tokens from local storage.
 */
export const clearAuthTokens = () => {
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("accessToken");
}

/**
 * Sets the refresh token in local storage.
 * @param {string} token - The refresh token to be stored.
 */
export const setRefreshToken = (token) => {
    localStorage.setItem("refreshToken", token);
}
