/**
 * @typedef {Object} ConfigService
 * @property {function(string, any=): any} get - Get config value
 * @property {function(string, any): void} set - Set config value
 * @property {function(string): boolean} isEnabled - Check if feature flag is enabled
 * @property {function(Object): void} setDefaults - Set default config values
 * @property {function(): ConfigService} createMock - Create mock instance
 */
