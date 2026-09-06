/**
 * Create a mock FetchUtils for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').FetchUtils}
 */
export function createMockFetchUtils(overrides = {}) {
  return {
    buildPageParams: vi.fn().mockReturnValue('?page-number=0&page-size=10'),
    getNextPageParam: vi.fn().mockReturnValue(1),
    getPreviousPageParam: vi.fn().mockReturnValue(0),
    pageReducer: vi.fn().mockReturnValue([]),
    ...overrides,
  };
}
