/**
 * @typedef {Object} StorageUtils
 * @property {Object} STORAGE_KEYS
 * @property {function(string, *=): *} get
 * @property {function(string, *): void} set
 * @property {function(string): void} remove
 * @property {function(): void} clear
 * @property {function(string, *=): *} getSession
 * @property {function(string, *): void} setSession
 * @property {function(string): void} removeSession
 * @property {function(): boolean} getLocalThemeMode
 * @property {function(boolean): void} setLocalThemeMode
 * @property {function(Object=): StorageUtils} createMock
 */