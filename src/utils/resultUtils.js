import {normalizeError} from './jwtAuthUtils';

/**
 * @typedef {{ success: boolean, data?: *, error?: Error }} Result
 */

/**
 * Wraps an async function in a result object.
 * @template T
 * @param {function(): Promise<T>} fn - The async function to wrap
 * @returns {Promise<Result>} The result object with success/error
 */
export const toResult = async (fn) => {
    try {
        return {success: true, data: await fn()};
    } catch (error) {
        return {success: false, error: normalizeError(error)};
    }
};
