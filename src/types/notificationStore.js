/**
 * @typedef {Object} NotificationStoreProps
 * @property {Record<string, any>} clientMethods
 * @property {boolean} isLoading
 * @property {boolean} isError
 * @property {Error|null} error
 * @property {function(Record<string, any>): void} setClientMethods
 * @property {function(boolean): void} setIsLoading
 * @property {function(boolean): void} setIsError
 * @property {function(Error): void} setError
 */