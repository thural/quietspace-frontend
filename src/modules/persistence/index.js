import { createMockPersistenceService } from './mock.js';

/**
 * PersistenceService facade.
 * Provides a unified interface for localStorage and sessionStorage.
 * @type {import('./types.js').PersistenceService}
 */
export const PersistenceService = {
  get(key) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  clear() {
    localStorage.clear();
  },

  getSession(key) {
    try {
      const value = sessionStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },

  setSession(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable
    }
  },

  removeSession(key) {
    sessionStorage.removeItem(key);
  },

  clearSession() {
    sessionStorage.clear();
  },

  createMock: createMockPersistenceService,
};

export default PersistenceService;

/**
 * Register PersistenceService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerPersistenceService(registry) {
  registry.register('persistence', PersistenceService);
}
