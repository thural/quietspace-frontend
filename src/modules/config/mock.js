/**
 * Create a mock ConfigService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').ConfigService}
 */
export function createMockConfigService(overrides = {}) {
  const config = {};
  return {
    get: vi.fn((key, defaultValue) => config[key] ?? defaultValue),
    set: vi.fn((key, value) => { config[key] = value; }),
    isEnabled: vi.fn(() => false),
    setDefaults: vi.fn(),
    ...overrides,
  };
}
