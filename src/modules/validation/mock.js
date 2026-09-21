/**
 * Create a mock ValidationService for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').ValidationService}
 */
export function createMockValidationService(overrides = {}) {
  return {
    registerValidator: vi.fn(),
    getValidator: vi.fn(),
    validateRequired: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateNotNullish: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateString: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateNumber: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateObject: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateArray: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateMinLength: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateMaxLength: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validatePattern: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateEnum: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateAll: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    validateFields: vi.fn().mockReturnValue({ valid: true, errors: {}, values: {} }),
    createSchemaValidator: vi.fn().mockReturnValue(() => ({ valid: true, errors: {}, values: {} })),
    validateSchema: vi.fn().mockReturnValue({ valid: true, errors: [] }),
    getSchemas: vi.fn().mockReturnValue([]),
    validatePasswordStrength: vi.fn().mockReturnValue({ valid: true, errors: [], value: undefined }),
    ...overrides,
  };
}
