/**
 * @typedef {{ success: boolean, data?: *, error?: Error }} AuthResult
 */

/**
 * Normalizes an unknown error into an Error instance.
 * @param {*} error - The error to normalize
 * @returns {Error} The normalized Error instance
 */
export const normalizeError = (error) => {
    return error instanceof Error ? error : new Error(String(error));
};

/**
 * Validates that a refresh token exists and returns it.
 * @param {string|null|undefined} token - The token to validate
 * @returns {string} The validated token
 * @throws {Error} If the token is empty, null, or undefined
 */
export const validateRefreshToken = (token) => {
    if (!token) {
        throw new Error('No refresh token available');
    }
    return token;
};

/**
 * Creates a successful auth result.
 * @param {*} [data] - The data to include
 * @returns {AuthResult} A successful result object
 */
export const createSuccessResult = (data) => ({
    success: true,
    data,
});

/**
 * Creates a failed auth result.
 * @param {Error} error - The error to include
 * @returns {AuthResult} A failed result object
 */
export const createErrorResult = (error) => ({
    success: false,
    error,
});

/**
 * Extracts the refresh token from an AuthResponse.
 * @param {object} response - The auth response
 * @returns {string} The refresh token
 */
export const extractRefreshToken = (response) => {
    return response.refreshToken;
};
