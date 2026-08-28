/**
 * Custom error class for API errors.
 * @property {number} [status] - The HTTP status code of the error
 */
export class ApiError extends Error {
    /**
     * @param {string} message - The error message
     * @param {number} [status] - The HTTP status code
     */
    constructor(message, status) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}
