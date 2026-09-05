import { describe, it, expect, beforeEach } from '@jest/globals';

const ValidationServiceModule = await import('@/services/validation/ValidationService.js');
const {
  validateRequired,
  validateNotNullish,
  validateString,
  validateNumber,
  validateObject,
  validateArray,
  validateMinLength,
  validateMaxLength,
  validatePattern,
  validateEnum,
  validateAll,
  validateFields,
  createSchemaValidator,
  registerValidator,
  getValidator,
} = ValidationServiceModule;
const ValidationService = ValidationServiceModule.default;

describe('ValidationService', () => {
  describe('validateRequired', () => {
    it('returns valid for defined values', () => {
      expect(validateRequired('test').valid).toBe(true);
      expect(validateRequired(0).valid).toBe(true);
      expect(validateRequired(false).valid).toBe(true);
      expect(validateRequired(null).valid).toBe(true);
    });

    it('returns invalid for undefined', () => {
      const result = validateRequired(undefined);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('field is required');
    });

    it('uses custom field name', () => {
      const result = validateRequired(undefined, 'chatId');
      expect(result.errors).toContain('chatId is required');
    });
  });

  describe('validateNotNullish', () => {
    it('returns valid for non-null values', () => {
      expect(validateNotNullish('test').valid).toBe(true);
      expect(validateNotNullish(0).valid).toBe(true);
      expect(validateNotNullish(false).valid).toBe(true);
    });

    it('returns invalid for null', () => {
      const result = validateNotNullish(null);
      expect(result.valid).toBe(false);
      expect(result.errors[0]).toContain('must not be null');
    });

    it('returns invalid for undefined', () => {
      const result = validateNotNullish(undefined);
      expect(result.valid).toBe(false);
    });
  });

  describe('validateString', () => {
    it('returns valid for strings', () => {
      expect(validateString('hello').valid).toBe(true);
      expect(validateString('').valid).toBe(true);
    });

    it('returns invalid for non-strings', () => {
      expect(validateString(123).valid).toBe(false);
      expect(validateString(null).valid).toBe(false);
      expect(validateString(undefined).valid).toBe(false);
    });
  });

  describe('validateNumber', () => {
    it('returns valid for numbers', () => {
      expect(validateNumber(0).valid).toBe(true);
      expect(validateNumber(42).valid).toBe(true);
      expect(validateNumber(-1.5).valid).toBe(true);
    });

    it('returns invalid for non-numbers', () => {
      expect(validateNumber('123').valid).toBe(false);
      expect(validateNumber(NaN).valid).toBe(false);
      expect(validateNumber(null).valid).toBe(false);
    });
  });

  describe('validateObject', () => {
    it('returns valid for plain objects', () => {
      expect(validateObject({}).valid).toBe(true);
      expect(validateObject({ a: 1 }).valid).toBe(true);
    });

    it('returns invalid for non-objects', () => {
      expect(validateObject(null).valid).toBe(false);
      expect(validateObject([]).valid).toBe(false);
      expect(validateObject('test').valid).toBe(false);
    });
  });

  describe('validateArray', () => {
    it('returns valid for arrays', () => {
      expect(validateArray([]).valid).toBe(true);
      expect(validateArray([1, 2]).valid).toBe(true);
    });

    it('returns invalid for non-arrays', () => {
      expect(validateArray({}).valid).toBe(false);
      expect(validateArray('test').valid).toBe(false);
      expect(validateArray(null).valid).toBe(false);
    });
  });

  describe('validateMinLength', () => {
    it('returns valid for strings meeting minimum', () => {
      expect(validateMinLength('abc', 3).valid).toBe(true);
      expect(validateMinLength('abcd', 3).valid).toBe(true);
    });

    it('returns invalid for strings below minimum', () => {
      expect(validateMinLength('ab', 3).valid).toBe(false);
    });

    it('returns invalid for non-strings', () => {
      expect(validateMinLength(123, 3).valid).toBe(false);
    });
  });

  describe('validateMaxLength', () => {
    it('returns valid for strings within maximum', () => {
      expect(validateMaxLength('abc', 5).valid).toBe(true);
      expect(validateMaxLength('abcde', 5).valid).toBe(true);
    });

    it('returns invalid for strings exceeding maximum', () => {
      expect(validateMaxLength('abcdef', 5).valid).toBe(false);
    });
  });

  describe('validatePattern', () => {
    it('returns valid for matching pattern', () => {
      expect(validatePattern('test@email.com', /^[^\s@]+@[^\s@]+\.[^\s@]+$/).valid).toBe(true);
    });

    it('returns invalid for non-matching pattern', () => {
      expect(validatePattern('invalid', /^[^\s@]+@[^\s@]+\.[^\s@]+$/).valid).toBe(false);
    });
  });

  describe('validateEnum', () => {
    it('returns valid for allowed values', () => {
      expect(validateEnum('a', ['a', 'b', 'c']).valid).toBe(true);
      expect(validateEnum('b', ['a', 'b', 'c']).valid).toBe(true);
    });

    it('returns invalid for disallowed values', () => {
      expect(validateEnum('d', ['a', 'b', 'c']).valid).toBe(false);
    });
  });

  describe('validateAll', () => {
    it('returns valid when all validators pass', () => {
      const result = validateAll('hello', [
        (v) => validateRequired(v),
        (v) => validateString(v),
        (v) => validateMinLength(v, 3),
      ]);
      expect(result.valid).toBe(true);
    });

    it('collects all errors when validators fail', () => {
      const result = validateAll(undefined, [
        (v) => validateRequired(v, 'name'),
        (v) => validateString(v, 'name'),
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBe(2);
    });
  });

  describe('validateFields', () => {
    it('validates multiple fields', () => {
      const result = validateFields({
        name: { value: 'John', validators: [(v) => validateRequired(v)] },
        age: { value: 25, validators: [(v) => validateNumber(v)] },
      });
      expect(result.valid).toBe(true);
      expect(result.values.name).toBe('John');
      expect(result.values.age).toBe(25);
    });

    it('reports per-field errors', () => {
      const result = validateFields({
        name: { value: undefined, validators: [(v) => validateRequired(v, 'name')] },
        age: { value: 'not a number', validators: [(v) => validateNumber(v, 'age')] },
      });
      expect(result.valid).toBe(false);
      expect(result.errors.name).toBeDefined();
      expect(result.errors.age).toBeDefined();
    });
  });

  describe('createSchemaValidator', () => {
    it('creates a reusable schema validator', () => {
      const schema = createSchemaValidator({
        email: [
          (v) => validateRequired(v, 'email'),
          (v) => validateString(v, 'email'),
        ],
        password: [
          (v) => validateRequired(v, 'password'),
          (v) => validateMinLength(v, 8, 'password'),
        ],
      });

      const validResult = schema({
        email: 'test@example.com',
        password: '12345678',
      });
      expect(validResult.valid).toBe(true);

      const invalidResult = schema({
        email: undefined,
        password: 'short',
      });
      expect(invalidResult.valid).toBe(false);
      expect(invalidResult.errors.email).toBeDefined();
      expect(invalidResult.errors.password).toBeDefined();
    });
  });

  describe('registerValidator', () => {
    it('registers and retrieves a custom validator', () => {
      const customValidator = (value) => {
        if (value === 'invalid') {
          return { valid: false, errors: ['custom error'], value };
        }
        return { valid: true, errors: [], value };
      };
      registerValidator('custom', customValidator);
      expect(getValidator('custom')).toBe(customValidator);
    });

    it('throws for non-function validator', () => {
      expect(() => registerValidator('bad', 'not a function')).toThrow(TypeError);
    });
  });

  describe('ValidationService default export', () => {
    it('has all validation methods', () => {
      expect(ValidationService.validateRequired).toBeDefined();
      expect(ValidationService.validateNotNullish).toBeDefined();
      expect(ValidationService.validateString).toBeDefined();
      expect(ValidationService.validateNumber).toBeDefined();
      expect(ValidationService.validateObject).toBeDefined();
      expect(ValidationService.validateArray).toBeDefined();
      expect(ValidationService.validateMinLength).toBeDefined();
      expect(ValidationService.validateMaxLength).toBeDefined();
      expect(ValidationService.validatePattern).toBeDefined();
      expect(ValidationService.validateEnum).toBeDefined();
      expect(ValidationService.validateAll).toBeDefined();
      expect(ValidationService.validateFields).toBeDefined();
      expect(ValidationService.createSchemaValidator).toBeDefined();
      expect(ValidationService.registerValidator).toBeDefined();
      expect(ValidationService.getValidator).toBeDefined();
    });
  });
});
