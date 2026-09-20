/**
 * @typedef {Object} AccessControlService
 * @property {function(Object): void} setClaims
 * @property {function(): void} clearClaims
 * @property {function(string): boolean} hasRole
 * @property {function(string): boolean} hasPermission
 * @property {function(string, Object=): boolean} can
 */

/**
 * @typedef {Object} AccessControlClaims
 * @property {string} userId
 * @property {string[]} roles
 * @property {string[]} permissions
 */

/**
 * @typedef {Object} AccessControlClaims
 * @property {string} userId
 * @property {string[]} roles
 * @property {string[]} permissions
 */