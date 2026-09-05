/**
 * Create a mock ConnectivityService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').ConnectivityService}
 */
export function createMockConnectivityService(overrides = {}) {
  return {
    isOnline: vi.fn(() => true),
    getStatus: vi.fn(() => 'online'),
    onChange: vi.fn(() => vi.fn()),
    check: vi.fn(() => Promise.resolve(true)),
    ...overrides,
  };
}
