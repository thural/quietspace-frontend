/**
 * @typedef {Object} RateLimitRecord
 * @property {number[]} attempts - Timestamps of failed attempts
 * @property {number} lockoutUntil - Timestamp when lockout expires
 */

/**
 * @typedef {Object} RateLimitStatus
 * @property {number} attempts - Number of failed attempts in current window
 * @property {number} maxAttempts - Maximum allowed attempts
 * @property {boolean} isLocked - Whether the identifier is currently locked out
 * @property {number} [lockoutUntil] - Timestamp when lockout expires
 * @property {number} remainingAttempts - Remaining attempts before lockout
 */

/**
 * @typedef {Object} LockoutStatus
 * @property {boolean} isLocked - Whether the identifier is currently locked out
 * @property {number} [lockoutUntil] - Timestamp when lockout expires
 * @property {number} [remainingMs] - Milliseconds until lockout expires
 */

/**
 * @typedef {Object} RateLimitStatus
 * @property {number} attempts - Number of failed attempts in current window
 * @property {number} maxAttempts - Maximum allowed attempts
 * @property {boolean} isLocked - Whether the identifier is currently locked out
 * @property {number} [lockoutUntil] - Timestamp when lockout expires
 * @property {number} remainingAttempts - Remaining attempts before lockout
 */