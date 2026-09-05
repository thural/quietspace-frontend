/**
 * Create a mock CacheService for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').CacheService}
 */
export function createMockCacheService(overrides = {}) {
  return {
    get: vi.fn(),
    set: vi.fn(),
    invalidate: vi.fn(),
    invalidatePattern: vi.fn(),
    clear: vi.fn(),
    subscribe: vi.fn().mockReturnValue(vi.fn()),
    getQueryData: vi.fn(),
    setQueryData: vi.fn(),
    removeQueryData: vi.fn(),
    invalidateQueries: vi.fn(),
    clearQueryCache: vi.fn(),
    ...overrides,
  };
}