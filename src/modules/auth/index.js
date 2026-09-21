import { normalizeError } from '@/core/normalizeError';
import { PasswordHistoryService, passwordHistoryService } from './PasswordHistoryService.js';
import { HaveIBeenPwnedService, haveIBeenPwnedService } from './HaveIBeenPwnedService.js';
import { DeviceFingerprintService, deviceFingerprintService } from './DeviceFingerprintService.js';
import { TrustedDeviceService, trustedDeviceService } from './TrustedDeviceService.js';

export { normalizeError };
export { PasswordHistoryService, passwordHistoryService };
export { HaveIBeenPwnedService, haveIBeenPwnedService };
export { DeviceFingerprintService, deviceFingerprintService };
export { TrustedDeviceService, trustedDeviceService };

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
 * @returns {object} A successful result object
 */
export const createSuccessResult = (data) => ({
    success: true,
    data,
});

/**
 * Creates a failed auth result.
 * @param {Error} error - The error to include
 * @returns {object} A failed result object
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

import { createMockAuthUtils } from './mock.js';

/** @type {import('./types.js').AuthUtils} */
export const AuthUtils = {
  normalizeError,
  validateRefreshToken,
  createSuccessResult,
  createErrorResult,
  extractRefreshToken,
  getRefreshToken,
  setRefreshToken,
  getAccessToken,
  setAccessToken,
  clearRefreshToken,
  clearAccessToken,
  clearAuthTokens,
  createMock: createMockAuthUtils,
};

export default AuthUtils;

/**
 * Register AuthUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerAuthUtils(registry) {
  registry.register('auth', AuthUtils);
}