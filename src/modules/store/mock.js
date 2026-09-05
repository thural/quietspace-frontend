import { Store, Signal, ComputedValue } from './types.js';

/**
 * Create a mock StoreService for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').StoreService}
 */
export function createMockStoreService(overrides = {}) {
  return {
    createStore: vi.fn(() => new Store()),
    signal: vi.fn(() => new Signal()),
    computed: vi.fn(() => new ComputedValue(() => ({}))),
    persist: vi.fn(),
    ...overrides,
  };
}