/**
 * @typedef {Object} UseAuthStoreProps
 * @property {boolean} isAuthenticated
 * @property {boolean} isLoading
 * @property {boolean} isError
 * @property {Error|null} error
 * @property {RefreshTokenResponse} data
 * @property {boolean} isActivationStage
 * @property {function(): void} resetAuthData
 * @property {function(AuthResponse): void} setAuthData
 * @property {function(boolean): void} setIsActivationStage
 * @property {function(boolean): void} setIsAuthenticated
 * @property {function(boolean): void} setIsLoading
 * @property {function(boolean): void} setIsError
 * @property {function(Error): void} setError
 */