import { normalizeError } from '@/core/normalizeError';
import { createMockResultUtils } from './mock.js';

/**
 * Wraps an async function in a result object.
 * @template T
 * @param {function(): Promise<T>} fn - The async function to wrap
 * @returns {Promise<{success: boolean, data?: T, error?: Error}>} The result object with success/error
 */
export const toResult = async (fn) => {
    try {
        return { success: true, data: await fn() };
    } catch (error) {
        return { success: false, error: normalizeError(error) };
    }
};

/**
 * Creates a successful result.
 * @param {*} [data] - The data to include
 * @returns {{ success: boolean, data: * }} A successful result object
 */
export const toSuccessResult = (data) => ({
    success: true,
    data,
});

/**
 * Creates an error result.
 * @param {Error|string} error - The error
 * @returns {{ success: boolean, error: * }} An error result object
 */
export const toErrorResult = (error) => ({
    success: false,
    error: normalizeError(error),
});

/**
 * Checks if a result is successful.
 * @param {{ success: boolean }} result - The result to check
 * @returns {boolean} True if successful
 */
export const isSuccess = (result) => result.success === true;

/**
 * Checks if a result is an error.
 * @param {{ success: boolean }} result - The result to check
 * @returns {boolean} True if error
 */
export const isError = (result) => result.success === false;

/**
 * Gets the data from a successful result.
 * @param {{ success: boolean, data: * }} result - The result
 * @returns {*} The data or null if error
 */
export const getData = (result) => result.success ? result.data : null;

/**
 * Gets the error from a failed result.
 * @param {{ success: boolean, error: * }} result - The result
 * @returns {*} The error or null if successful
 */
export const getError = (result) => !result.success ? result.error : null;

/**
 * Main ResultUtils facade.
 * Result wrapper utilities for async operations.
 */
export const ResultUtils = {
  toResult,
  toSuccessResult,
  toErrorResult,
  isSuccess,
  isError,
  getData,
  getError,
  createMock: createMockResultUtils,
};

export { createMockResultUtils };
export default ResultUtils;

/**
 * Register ResultUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerResultUtils(registry) {
  registry.register('result', ResultUtils);
}
