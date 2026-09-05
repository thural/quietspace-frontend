/**
 * @typedef {Object} ValidationService
 * @property {function(Object, any): {valid: boolean, errors: string[]}} validate
 * @property {function(Object, string, any): {valid: boolean, errors: string[]}} validateField
 * @property {function(Object, any): Promise<{valid: boolean, errors: string[]}>} validateAsync
 * @property {function(Object, any): void} registerRule
 * @property {function(Object, string=): Schema} createSchema  // 'custom' | 'zod'
 * @property {function(): ValidationService} createMock
 */

/**
 * @typedef {Object} Schema
 * @property {string} name - Schema name
 * @property {Object} rules - Field rules definition
 * @property {function(Object, string): {valid: boolean, errors: string[]}} validate - Validate function
 */

/**
 * @typedef {Object} Rule
 * @param {*} value - Value to validate
 * @param {Object} [options] - Rule options
 * @returns {{ valid: boolean, message?: string }}
 */
export function validateRequired(value, fieldName = 'field') {
  if (value === undefined || value === null) {
    return { valid: false, message: `${fieldName} is required` };
  }
  return { valid: true };
}

export function validateMinLength(value, min, fieldName = 'field') {
  if (typeof value === 'string' && value.length < min) {
    return { valid: false, message: `${fieldName} must be at least ${min} characters` };
  }
  return { valid: true };
}

export function validateMaxLength(value, max, fieldName = 'field') {
  if (typeof value === 'string' && value.length > max) {
    return { valid: false, message: `${fieldName} must be at most ${max} characters` };
  }
  return { valid: true };
}

export function validatePattern(value, pattern, fieldName = 'field') {
  if (typeof value === 'string' && !pattern.test(value)) {
    return { valid: false, message: `${fieldName} format is invalid` };
  }
  return { valid: true };
}

export function validateEnum(value, allowed, fieldName = 'field') {
  if (!allowed.includes(value)) {
    return { valid: false, message: `${fieldName} must be one of: ${allowed.join(', ')}` };
  }
  return { valid: true };
}