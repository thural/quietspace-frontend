/**
 * Create a mock LoggerService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').LoggerService}
 */
export function createMockLoggerService(overrides = {}) {
  return {
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    setLevel: vi.fn(),
    child: vi.fn(() => createMockLoggerService()),
    ...overrides,
  };
}
