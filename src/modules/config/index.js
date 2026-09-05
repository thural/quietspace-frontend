import { createMockConfigService } from './mock.js';

let config = {};
const featureFlags = new Map();

/**
 * ConfigService facade.
 * Provides centralized access to environment variables and feature flags.
 * @type {import('./types.js').ConfigService}
 */
export const ConfigService = {
  get(key, defaultValue = undefined) {
    // Check environment variables first
    if (typeof import.meta !== 'undefined' && import.meta.env && key in import.meta.env) {
      return import.meta.env[key];
    }
    // Fall back to runtime config
    return config[key] ?? defaultValue;
  },

  set(key, value) {
    config[key] = value;
  },

  isEnabled(flagName) {
    return featureFlags.get(flagName) ?? false;
  },

  setDefaults(defaults) {
    config = { ...defaults, ...config };
  },

  createMock: createMockConfigService,
};

export default ConfigService;
