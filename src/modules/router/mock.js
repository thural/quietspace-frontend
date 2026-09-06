/**
 * Create a mock RouterService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').RouterService}
 */
export function createMockRouterService(overrides = {}) {
  return {
    createRouter: vi.fn(() => ({
      start: vi.fn(),
      navigate: vi.fn(),
      destroy: vi.fn(),
      getCurrentRoute: vi.fn(() => ({ route: null, params: {} })),
      use: vi.fn(),
    })),
    navigatePath: vi.fn(),
    goBack: vi.fn(),
    goForward: vi.fn(),
    go: vi.fn(),
    replacePath: vi.fn(),
    ...overrides,
  };
}
