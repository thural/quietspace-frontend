/**
 * Validation rules.
 * - Old-style functions (required, minLength, etc.) return { valid, errors, value }
 * - validateIs* functions take an object, throw on failure, return input on success
 */

/**
 * Creates a validation result
 * @param {boolean} valid
 * @param {string[]} errors
 * @param {*} value
 * @returns {{ valid: boolean, errors: string[], value: * }}
 */
function createResult(valid, errors = [], value = undefined) {
  return { valid, errors, value };
}

/**
 * Validates a value is not undefined
 * @param {*} value
 * @param {string} [fieldName='field']
 * @returns {{ valid: boolean, errors: string[], value: * }}
 */
export function required(value, fieldName = 'field') {
  if (value === undefined) {
    return createResult(false, [`${fieldName} is required`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a string has minimum length
 * @param {string} value
 * @param {number} min
 * @param {string} [fieldName='field']
 * @returns {{ valid: boolean, errors: string[], value: * }}
 */
export function minLength(value, min, fieldName = 'field') {
  const strResult = required(value, fieldName);
  if (!strResult.valid) return strResult;

  if (typeof value === 'string' && value.length < min) {
    return createResult(false, [`${fieldName} must be at least ${min} characters`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a string has maximum length
 * @param {string} value
 * @param {number} max
 * @param {string} [fieldName='field']
 * @returns {{ valid: boolean, errors: string[], value: * }}
 */
export function maxLength(value, max, fieldName = 'field') {
  const strResult = required(value, fieldName);
  if (!strResult.valid) return strResult;

  if (typeof value === 'string' && value.length > max) {
    return createResult(false, [`${fieldName} must be at most ${max} characters`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value matches a regex pattern
 * @param {string} value
 * @param {RegExp} pattern
 * @param {string} [fieldName='field']
 * @returns {{ valid: boolean, errors: string[], value: * }}
 */
export function pattern(value, regex, fieldName = 'field') {
  const strResult = required(value, fieldName);
  if (!strResult.valid) return strResult;

  if (!regex.test(value)) {
    return createResult(false, [`${fieldName} format is invalid`], value);
  }
  return createResult(true, [], value);
}

/**
 * Validates a value is one of allowed values
 * @param {*} value
 * @param {*[]} allowed
 * @param {string} [fieldName='field']
 * @returns {{ valid: boolean, errors: string[], value: * }}
 */
export function enumRule(value, allowed, fieldName = 'field') {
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
 * Validate that all values in an object are not undefined.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are defined
 * @throws {Error} If any value is undefined
 */
export function validateIsNotUndefined(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined) {
      throw new Error(`Value is undefined`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are not null.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are not null
 * @throws {Error} If any value is null
 */
export function validateIsNotNull(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === null) {
      throw new Error(`Value is null`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are not nullish (null or undefined).
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are not nullish
 * @throws {Error} If any value is null or undefined
 */
export function validateIsNotNullish(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === null || value === undefined) {
      throw new Error(`Value is nullish`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are strings.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are strings
 * @throws {Error} If any value is not a string
 */
export function validateIsString(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value !== 'string') {
      throw new Error(`Value is not a string`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are numbers.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are numbers
 * @throws {Error} If any value is not a number
 */
export function validateIsNumber(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value !== 'number' || isNaN(value)) {
      throw new Error(`Value is not a number`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are booleans.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are booleans
 * @throws {Error} If any value is not a boolean
 */
export function validateIsBoolean(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value !== 'boolean') {
      throw new Error(`Value is not a boolean`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are plain objects (not null, not arrays).
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are objects
 * @throws {Error} If any value is not an object
 */
export function validateIsObject(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      throw new Error(`Value is not an object`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are arrays.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are arrays
 * @throws {Error} If any value is not an array
 */
export function validateIsArray(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (!Array.isArray(value)) {
      throw new Error(`Value is not an array`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are functions.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are functions
 * @throws {Error} If any value is not a function
 */
export function validateIsFunction(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value !== 'function') {
      throw new Error(`Value is not a function`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are valid Date instances.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are valid Dates
 * @throws {Error} If any value is not a valid Date
 */
export function validateIsDate(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (!(value instanceof Date) || isNaN(value.getTime())) {
      throw new Error(`Value is not a valid Date`);
    }
  }
  return obj;
}

/**
 * Validate that all values in an object are symbols.
 * @param {Object} obj - Object with values to validate
 * @returns {Object} The input object if all values are symbols
 * @throws {Error} If any value is not a symbol
 */
export function validateIsSymbol(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value !== 'symbol') {
      throw new Error(`Value is not a symbol`);
    }
  }
  return obj;
}
