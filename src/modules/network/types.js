/**
 * @typedef {Object} RequestOptions
 * @property {string} [method='GET'] - HTTP method
 * @property {*} [body] - Request body
 * @property {object} [headers] - Request headers
 */

/**
 * @typedef {Object} NetworkService
 * @property {function(string, RequestOptions=): Promise<any>} get
 * @property {function(string, any, RequestOptions=): Promise<any>} post
 * @property {function(string, any, RequestOptions=): Promise<any>} put
 * @property {function(string, any, RequestOptions=): Promise<any>} patch
 * @property {function(string, RequestOptions=): Promise<any>} delete
 * @property {function(string): void} setAuthToken
 * @property {function(function): number} addRequestInterceptor
 * @property {function(function): number} addResponseInterceptor
 * @property {function(number): void} removeInterceptor
 * @property {function(): NetworkService} createMock
 */

/**
 * Network error class.
 * @property {number} status - HTTP status code
 * @property {string} message - Error message
 */
export class NetworkError extends Error {
    constructor(message, status) {
        super(message);
        this.name = 'NetworkError';
        this.status = status;
    }
}

/**
 * API error class.
 * @property {number} status - HTTP status code
 * @property {string} message - Error message
 * @property {*} data - Error response data
 */
export class ApiError extends Error {
    constructor(message, status, data) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.data = data;
    }
    
    isClientError() {
        return this.status >= 400 && this.status < 500;
    }
    
    isServerError() {
        return this.status >= 500;
    }
    
    isNetworkError() {
        return this.status === 0 || this.status === 'ECONNABORTED' || this.status === 'ETIMEDOUT';
    }
    
    isRetryable() {
        return this.isNetworkError() || this.isServerError();
    }
}

/**
 * Timeout error class.
 * @property {number} timeout - Timeout in milliseconds
 */
export class TimeoutError extends Error {
    constructor(timeout) {
        super(`Request timed out after ${timeout}ms`);
        this.name = 'TimeoutError';
        this.timeout = timeout;
    }
}