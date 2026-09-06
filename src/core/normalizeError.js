/**
 * Normalizes an unknown error into an Error instance.
 * @param {*} error - The error to normalize
 * @returns {Error} The normalized Error instance
 */
export function normalizeError(error) {
  return error instanceof Error ? error : new Error(String(error));
}
