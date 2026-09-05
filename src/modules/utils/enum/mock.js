/**
 * Creates a mock EnumUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {EnumUtils}
 */
export function createMockEnumUtils(overrides = {}) {
  return {
    getEnumValueFromString: vi.fn((enumType, str) => enumType[str]),
    getEnumKeys: vi.fn((enumType) => Object.keys(enumType)),
    getEnumValues: vi.fn((enumType) => Object.values(enumType)),
    isValidEnumValue: vi.fn(() => true),
    hasFlag: vi.fn(() => true),
    setFlag: vi.fn((bm, f) => bm | f),
    clearFlag: vi.fn((bm, f) => bm & ~f),
    toggleFlag: vi.fn((bm, f) => bm ^ f),
    combineFlags: vi.fn((...flags) => flags.reduce((a, b) => a | b, 0)),
    ...overrides,
  };
}