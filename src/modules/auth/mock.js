/**
 * Create a mock AuthUtils for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').AuthUtils}
 */
export function createMockAuthUtils(overrides = {}) {
  return {
    normalizeError: vi.fn((e) => e instanceof Error ? e : new Error(String(e))),
    validateRefreshToken: vi.fn((t) => { if (!t) throw new Error('No refresh token available'); return t; }),
    createSuccessResult: vi.fn((data) => ({ success: true, data })),
    createErrorResult: vi.fn((error) => ({ success: false, error })),
    extractRefreshToken: vi.fn((r) => r.refreshToken),
    getRefreshToken: vi.fn(() => 'mock-refresh-token'),
    setRefreshToken: vi.fn(),
    getAccessToken: vi.fn(() => 'mock-access-token'),
    setAccessToken: vi.fn(),
    clearRefreshToken: vi.fn(),
    clearAccessToken: vi.fn(),
    clearAuthTokens: vi.fn(),
    ...overrides,
  };
}