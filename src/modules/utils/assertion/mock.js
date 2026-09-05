/**
 * Creates a mock AssertionUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {AssertionUtils}
 */
export function createMockAssertionUtils(overrides = {}) {
  return {
    assertAllConditions: vi.fn(),
    assertCondition: vi.fn(),
    assertTypeOfObject: vi.fn(),
    assertTypeOfObjectWithSchema: vi.fn(),
    assertIsNotUndefined: vi.fn(),
    assertIsString: vi.fn(),
    assertIsNumber: vi.fn(),
    assertIsNotNull: vi.fn(),
    assertIsNotNullish: vi.fn(),
    assertIsBoolean: vi.fn(),
    assertIsObject: vi.fn(),
    assertIsArray: vi.fn(),
    assertIsFunction: vi.fn(),
    assertIsDate: vi.fn(),
    assertIsSymbol: vi.fn(),
    invariant: vi.fn(),
    unreachable: vi.fn(),
    ...overrides,
  };
}