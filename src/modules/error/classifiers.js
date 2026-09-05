/**
 * Error classification utilities
 * Categorizes errors for proper handling and reporting
 */

/**
 * Classify an error by type
 * @param {Error} error - The error to classify
 * @returns {string} Classification category
 */
export function classifyError(error) {
  if (!error) return 'unknown';

  const name = error.name || '';
  const message = error.message || '';

  // Network errors
  if (name === 'NetworkError' || message.includes('network') || message.includes('fetch')) {
    return 'network';
  }

  // Authentication/Authorization errors
  if (name === 'AuthError' || message.includes('auth') || message.includes('unauthorized') || message.includes('401') || message.includes('403')) {
    return 'auth';
  }

  // Validation errors
  if (name === 'ValidationError' || message.includes('validation') || message.includes('invalid')) {
    return 'validation';
  }

  // Timeout errors
  if (name === 'TimeoutError' || message.includes('timeout') || message.includes('timed out')) {
    return 'timeout';
  }

  // Server errors
  if (message.includes('500') || message.includes('server error')) {
    return 'server';
  }

  // Client errors
  if (message.includes('400') || message.includes('bad request')) {
    return 'client';
  }

  return 'unknown';
}

/**
 * Get user-friendly error message
 * @param {Error} error - The error
 * @returns {string} User-friendly message
 */
export function getUserMessage(error) {
  const category = classifyError(error);

  switch (category) {
    case 'network':
      return 'Network connection failed. Please check your connection and try again.';
    case 'auth':
      return 'Authentication failed. Please log in again.';
    case 'validation':
      return 'Invalid input. Please check your data and try again.';
    case 'timeout':
      return 'Request timed out. Please try again.';
    case 'server':
      return 'Server error. Please try again later.';
    case 'client':
      return 'Invalid request. Please check your input.';
    default:
      return 'An unexpected error occurred. Please try again.';
  }
}

/**
 * Get error severity level
 * @param {Error} error - The error
 * @returns {'low'|'medium'|'high'|'critical'} Severity level
 */
export function getSeverity(error) {
  const category = classifyError(error);

  switch (category) {
    case 'auth':
    case 'server':
      return 'critical';
    case 'network':
    case 'timeout':
      return 'high';
    case 'validation':
    case 'client':
      return 'medium';
    default:
      return 'low';
  }
}

export default {
  classifyError,
  getUserMessage,
  getSeverity,
};