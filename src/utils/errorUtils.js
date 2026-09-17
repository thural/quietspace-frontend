/**
 * Error utility functions for classifying and handling errors.
 * Re-exports from classifiers.js for single source of truth.
 */

import { ApiError } from '@/modules/network/types.js';
import { classifyError, getUserMessage, getSeverity } from '@/modules/error/classifiers.js';

/**
 * Checks if an error is a retryable error (network error or server error).
 * @param {Error} error - The error to check
 * @returns {boolean} True if the error is retryable
 */
export function isRetryableError(error) {
  if (error instanceof ApiError) {
    return error.isRetryable();
  }
  
  // Network errors (no response) are retryable
  return error.code === 'ECONNABORTED' || error.code === 'ENOTFOUND' || error.code === 'ETIMEDOUT' || error.code === 'ENETUNREACH';
}

/**
 * Checks if an error is a client error (4xx).
 * @param {Error} error - The error to check
 * @returns {boolean} True if the error is a client error (4xx)
 */
export function isClientError(error) {
  if (error instanceof ApiError) {
    return error.isClientError();
  }
  return false;
}

/**
 * Checks if an error is a server error (5xx).
 * @param {Error} error - The error to check
 * @returns {boolean} True if the error is a server error (5xx)
 */
export function isServerError(error) {
  if (error instanceof ApiError) {
    return error.isServerError();
  }
  return false;
}

/**
 * Checks if an error is a network error.
 * @param {Error} error - The error to check
 * @returns {boolean} True if the error is a network error
 */
export function isNetworkError(error) {
  if (error instanceof ApiError) {
    return error.isNetworkError();
  }
  return false;
}

/**
 * Gets the HTTP status code from an error.
 * @param {Error} error - The error to check
 * @returns {number|null} The HTTP status code or null if not available
 */
export function getErrorStatus(error) {
  if (error instanceof ApiError) {
    return error.status;
  }
  return error.response?.status || null;
}

// Re-export classifiers for unified error handling
export { classifyError, getUserMessage, getSeverity } from '@/modules/error/classifiers.js';
export { ApiError } from '@/modules/network/types.js';