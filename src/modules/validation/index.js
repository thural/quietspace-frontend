import { schemas } from './schemas/index.js';
import { createMockValidationService } from './mock.js';

/**
 * @typedef {Object} ValidationResult
 * @property {boolean} valid - Whether validation passed
 * @property {string[]} errors - List of error messages
 * @property {*} value - The validated/transformed value
 */

/**
 * @typedef {Function} Validator
 * @param {*} value - Value to validate
 * @param {Object} [options] - Validation options
 * @returns {ValidationResult}
 */

/**
 * @typedef {Object} Schema
 * @property {string} name - Schema name
 * @property {Object} rules - Field rules definition
 */

// Re-export validateIs* functions from rules
export { validateIsArray, validateIsBoolean, validateIsDate, validateIsFunction, validateIsNotNull, validateIsNotNullish, validateIsNotUndefined, validateIsNumber, validateIsObject, validateIsString, validateIsSymbol } from './rules/index.js';

const validators = new Map();

/**
 * Creates a validation result
 * @param {boolean} valid
 * @param {string[]} errors
 * @param {*} value
 * @returns {ValidationResult}
 */
function createResult(valid, errors = [], value = undefined) {
  return { valid, errors, value };
}

/**
 * Registers a custom validator
 * @param {string} name - Validator name
 * @param {Validator} fn - Validator function
 */
export function registerValidator(name, fn) {
  if (typeof fn !== 'function') {
    throw new TypeError(`Validator "${name}" must be a function`);
  }
  validators.set(name, fn);
}

/**
 * Gets a registered validator by name
 * @param {string} name
 * @returns {Validator|undefined}
 */
export function getValidator(name) {
  return validators.get(name);
}

/**
 * Validates a value is not undefined
 * @param {*} value
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateRequired(value, fieldName = 'field') {
  if (value === undefined) {
    return createResult(false, [`${fieldName} is required`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value is not null or undefined
 * @param {*} value
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateNotNullish(value, fieldName = 'field') {
  if (value === null || value === undefined) {
    return createResult(false, [`${fieldName} must not be null or undefined`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value is a string
 * @param {*} value
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateString(value, fieldName = 'field') {
  if (typeof value !== 'string') {
    return createResult(false, [`${fieldName} must be a string`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value is a number
 * @param {*} value
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateNumber(value, fieldName = 'field') {
  if (typeof value !== 'number' || isNaN(value)) {
    return createResult(false, [`${fieldName} must be a number`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value is an object (not null, not array)
 * @param {*} value
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateObject(value, fieldName = 'field') {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return createResult(false, [`${fieldName} must be an object`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value is an array
 * @param {*} value
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateArray(value, fieldName = 'field') {
  if (!Array.isArray(value)) {
    return createResult(false, [`${fieldName} must be an array`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a string has minimum length
 * @param {string} value
 * @param {number} min
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateMinLength(value, min, fieldName = 'field') {
  const strResult = validateString(value, fieldName);
  if (!strResult.valid) return strResult;

  if (value.length < min) {
    return createResult(false, [`${fieldName} must be at least ${min} characters`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a string has maximum length
 * @param {string} value
 * @param {number} max
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateMaxLength(value, max, fieldName = 'field') {
  const strResult = validateString(value, fieldName);
  if (!strResult.valid) return strResult;

  if (value.length > max) {
    return createResult(false, [`${fieldName} must be at most ${max} characters`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value matches a regex pattern
 * @param {string} value
 * @param {RegExp} pattern
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validatePattern(value, pattern, fieldName = 'field') {
  const strResult = validateString(value, fieldName);
  if (!strResult.valid) return strResult;

  if (!pattern.test(value)) {
    return createResult(false, [`${fieldName} format is invalid`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value is one of allowed values
 * @param {*} value
 * @param {*[]} allowed
 * @param {string} [fieldName='field']
 * @returns {ValidationResult}
 */
export function validateEnum(value, allowed, fieldName = 'field') {
  if (!allowed.includes(value)) {
    return createResult(
      false,
      [`${fieldName} must be one of: ${allowed.join(', ')}`],
      value
    );
  }
  return createResult(true, [], value);
}

/**
 * Runs multiple validators on a value and collects all errors
 * @param {*} value
 * @param {Validator[]} validatorFns
 * @returns {ValidationResult}
 */
export function validateAll(value, validatorFns) {
  const allErrors = [];
  let lastValue = value;

  for (const fn of validatorFns) {
    const result = fn(lastValue);
    if (!result.valid) {
      allErrors.push(...result.errors);
    }
    lastValue = result.value;
  }

  return createResult(allErrors.length === 0, allErrors, lastValue);
}

/**
 * Validates multiple fields at once
 * @param {Object} fields - { fieldName: { value, validators[] } }
 * @returns {{ valid: boolean, errors: Object<string, string[]>, values: Object<string, *> }}
 */
export function validateFields(fields) {
  const errors = {};
  const values = {};
  let valid = true;

  for (const [fieldName, { value, validators: fns }] of Object.entries(fields)) {
    const result = validateAll(value, fns);
    values[fieldName] = result.value;
    if (!result.valid) {
      valid = false;
      errors[fieldName] = result.errors;
    }
  }

  return { valid, errors, values };
}

/**
 * Creates a composite validator from multiple named validators
 * @param {Object} schema - { fieldName: Validator[] }
 * @returns {Validator}
 */
export function createSchemaValidator(schema) {
  return (data) => {
    const fields = {};
    for (const [fieldName, fns] of Object.entries(schema)) {
      fields[fieldName] = { value: data?.[fieldName], validators: fns };
    }
    return validateFields(fields);
  };
}

/**
 * Main ValidationService facade.
 * Provides both custom rule-based validation and schema-based validation.
 * The adapter pattern allows swapping between 'custom' rules and 'zod' schemas.
 */
export const ValidationService = {
  registerValidator,
  getValidator,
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
  createMock: createMockValidationService,

  /**
   * Validate data using a named schema.
   * @param {string} schemaName - Name of the schema to use
   * @param {Object} data - Data to validate
   * @returns {ValidationResult}
   */
  validateSchema(schemaName, data) {
    const schema = schemas[schemaName];
    if (!schema) {
      return { valid: false, errors: [`Schema "${schemaName}" not found`] };
    }
    return schema(data);
  },

  /**
   * Get all available schema names.
   * @returns {string[]}
   */
  getSchemas() {
    return Object.keys(schemas);
  },

  /**
   * Validates password strength requirements
   * @param {string} password
   * @param {Object} [options] - Options for customizing requirements
   * @returns {ValidationResult}
   */
  validatePasswordStrength(password, options = {}) {
    const minLength = options.minLength ?? 8;
    const requireUppercase = options.requireUppercase ?? true;
    const requireLowercase = options.requireLowercase ?? true;
    const requireNumber = options.requireNumber ?? true;
    const requireSpecial = options.requireSpecial ?? true;

    const errors = [];

    if (typeof password !== 'string') {
      return createResult(false, ['Password must be a string'], password);
    }

    if (password.length < minLength) {
      errors.push(`Password must be at least ${minLength} characters`);
    }

    if (requireUppercase && !/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }

    if (requireLowercase && !/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }

    if (requireNumber && !/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }

    if (requireSpecial && !/[^A-Za-z0-9]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }

    return createResult(errors.length === 0, errors, password);
  },
};

export { createMockValidationService };
export default ValidationService;

/**
 * Register ValidationService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerValidationService(registry) {
  registry.register('validation', ValidationService);
}
