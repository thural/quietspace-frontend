/**
 * Create a mock NetworkService for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').NetworkService}
 */
export function createMockNetworkService(overrides = {}) {
  return {
    get: vi.fn().mockResolvedValue({ success: true, data: {} }),
    post: vi.fn().mockResolvedValue({ success: true, data: {} }),
    put: vi.fn().mockResolvedValue({ success: true, data: {} }),
    patch: vi.fn().mockResolvedValue({ success: true, data: {} }),
    delete: vi.fn().mockResolvedValue({ success: true, data: {} }),
    setAuthToken: vi.fn(),
    addRequestInterceptor: vi.fn().mockReturnValue(1),
    addResponseInterceptor: vi.fn().mockReturnValue(1),
    removeInterceptor: vi.fn(),
    ...overrides,
  };
}