/**
 * Creates a mock TypeUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {TypeUtils}
 */
export function createMockTypeUtils(overrides = {}) {
  return {
    isComment: vi.fn(() => false),
    isUserProfile: vi.fn(() => false),
    isRepost: vi.fn(() => false),
    toString: vi.fn((v) => String(v)),
    toNumber: vi.fn((v) => Number(v)),
    toBoolean: vi.fn((v) => Boolean(v)),
    isPlainObject: vi.fn(() => false),
    hasKeys: vi.fn(() => true),
    isEmpty: vi.fn(() => false),
    ...overrides,
  };
}