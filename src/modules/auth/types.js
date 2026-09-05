/**
 * @typedef {Object} AuthUtils
 * @property {function(*): Error} normalizeError - Normalize error to Error instance
 * @property {function(string|null|undefined): string} validateRefreshToken - Validate refresh token exists
 * @property {function(*): object} createSuccessResult - Create success result object
 * @property {function(Error): object} createErrorResult - Create error result object
 * @property {function(object): string} extractRefreshToken - Extract refresh token from response
 * @property {function(): string} getRefreshToken - Get refresh token from localStorage
 * @property {function(string): void} setRefreshToken - Set refresh token in localStorage
 * @property {function(): string|null} getAccessToken - Get access token from localStorage
 * @property {function(string): void} setAccessToken - Set access token in localStorage
 * @property {function(): void} clearRefreshToken - Clear refresh token
 * @property {function(): void} clearAccessToken - Clear access token
 * @property {function(): void} clearAuthTokens - Clear all auth tokens
 * @property {function(): AuthUtils} createMock - Create mock instance
 */