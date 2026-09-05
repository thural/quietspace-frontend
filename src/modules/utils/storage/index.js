import { get, set, remove, clear } from './local.js';
import { getSession, setSession, removeSession } from './local.js';
import { STORAGE_KEYS } from './keys.js';
import { getLocalThemeMode, setLocalThemeMode } from './theme.js';
import { createMockStorageUtils } from './mock.js';

/** @type {import('./types.js').StorageUtils} */
export const StorageUtils = {
  STORAGE_KEYS,
  get,
  set,
  remove,
  clear,
  getSession,
  setSession,
  removeSession,
  getLocalThemeMode,
  setLocalThemeMode,
  createMock: createMockStorageUtils,
};

export default StorageUtils;

/**
 * Register StorageUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerStorageUtils(registry) {
  registry.register('storageUtils', StorageUtils);
}