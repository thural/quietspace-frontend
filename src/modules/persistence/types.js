/**
 * @typedef {Object} PersistenceService
 * @property {function(string): any} get - Get value from localStorage (JSON parsed)
 * @property {function(string, any): void} set - Set value in localStorage (JSON stringified)
 * @property {function(string): void} remove - Remove value from localStorage
 * @property {function(): void} clear - Clear all localStorage
 * @property {function(string): any} getSession - Get value from sessionStorage
 * @property {function(string, any): void} setSession - Set value in sessionStorage
 * @property {function(string): void} removeSession - Remove value from sessionStorage
 * @property {function(): void} clearSession - Clear all sessionStorage
 * @property {function(): PersistenceService} createMock - Create mock instance
 */
