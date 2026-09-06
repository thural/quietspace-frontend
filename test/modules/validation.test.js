import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Bridge: vi.fn() in mocks → jest.fn() in Jest runtime
globalThis.vi = { fn: jest.fn };

const mod = await import('@/modules/validation');
const ValidationService = mod.default;
const { createMockValidationService } = mod;

describe('ValidationService facade contract', () => {
  it('exports a default ValidationService object', () => {
    expect(ValidationService).toBeDefined();
    expect(typeof ValidationService).toBe('object');
  });

  it('has createMock property pointing to createMockValidationService', () => {
    expect(ValidationService.createMock).toBe(createMockValidationService);
  });

  it('createMockValidationService is a function', () => {
    expect(typeof createMockValidationService).toBe('function');
  });

  describe('createMockValidationService', () => {
    let mock;

    beforeEach(() => {
      mock = createMockValidationService();
    });

    it('returns an object with all facade methods as mocked functions', () => {
      const expectedMethods = [
        'registerValidator', 'getValidator',
        'validateRequired', 'validateNotNullish',
        'validateString', 'validateNumber',
        'validateObject', 'validateArray',
        'validateMinLength', 'validateMaxLength',
        'validatePattern', 'validateEnum',
        'validateAll', 'validateFields',
        'createSchemaValidator', 'validateSchema', 'getSchemas',
      ];

      for (const method of expectedMethods) {
        expect(mock[method]).toBeDefined();
        expect(typeof mock[method]).toBe('function');
      }
    });

    it('each method returns a sensible default when called', () => {
      expect(mock.validateRequired('test')).toEqual(expect.objectContaining({ valid: expect.any(Boolean) }));
      expect(mock.validateString('test')).toEqual(expect.objectContaining({ valid: expect.any(Boolean) }));
      expect(mock.validateNumber(1)).toEqual(expect.objectContaining({ valid: expect.any(Boolean) }));
      expect(mock.getSchemas()).toEqual([]);
    });

    it('accepts overrides that replace defaults', () => {
      const customFn = jest.fn().mockReturnValue({ valid: false, errors: ['custom'] });
      const mockWithOverride = createMockValidationService({
        validateRequired: customFn,
      });

      expect(mockWithOverride.validateRequired).toBe(customFn);
      expect(mockWithOverride.validateRequired('x')).toEqual({ valid: false, errors: ['custom'] });
      // Other methods still have defaults
      expect(mockWithOverride.validateString).not.toBe(customFn);
    });
  });
});

describe('ValidationService registerValidationService', () => {
  it('is exported as a named function', () => {
    expect(typeof mod.registerValidationService).toBe('function');
  });

  it('registers the facade on a mock registry', () => {
    const mockRegistry = { register: jest.fn() };
    mod.registerValidationService(mockRegistry);
    expect(mockRegistry.register).toHaveBeenCalledWith('validation', ValidationService);
  });
});

describe('ValidationService re-exports', () => {
  it('re-exports validateIsNotUndefined from rules', () => {
    expect(typeof mod.validateIsNotUndefined).toBe('function');
  });

  it('re-exports all validateIs* type guards', () => {
    const typeGuards = [
      'validateIsArray', 'validateIsBoolean', 'validateIsDate',
      'validateIsFunction', 'validateIsNotNull', 'validateIsNotNullish',
      'validateIsNotUndefined', 'validateIsNumber', 'validateIsObject',
      'validateIsString', 'validateIsSymbol',
    ];
    for (const name of typeGuards) {
      expect(typeof mod[name]).toBe('function');
    }
  });
});
