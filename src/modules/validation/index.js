/**
 * Validates that none of the variables are undefined and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is undefined
 */
export function validateIsNotUndefined(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (value === undefined) {
            throw new Error(`${key} - ${customMessage || 'Value is undefined'}`);
        }
    }
    return variables;
}

/**
 * Validates that none of the variables are null and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is null
 */
export function validateIsNotNull(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (value === null) {
            throw new Error(`${key} - ${customMessage || 'Value is null'}`);
        }
    }
    return variables;
}

/**
 * Validates that none of the variables are nullish and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is nullish
 */
export function validateIsNotNullish(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (value === null || value === undefined) {
            throw new Error(`${key} - ${customMessage || 'Value is nullish'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are strings and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not a string
 */
export function validateIsString(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (typeof value !== 'string') {
            throw new Error(`${key} - ${customMessage || 'Value is not a string'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are numbers and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not a number
 */
export function validateIsNumber(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (typeof value !== 'number') {
            throw new Error(`${key} - ${customMessage || 'Value is not a number'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are booleans and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not a boolean
 */
export function validateIsBoolean(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (typeof value !== 'boolean') {
            throw new Error(`${key} - ${customMessage || 'Value is not a boolean'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are objects and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not an object
 */
export function validateIsObject(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (typeof value !== 'object' || value === null) {
            throw new Error(`${key} - ${customMessage || 'Value is not an object'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are arrays and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not an array
 */
export function validateIsArray(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (!Array.isArray(value)) {
            throw new Error(`${key} - ${customMessage || 'Value is not an array'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are functions and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not a function
 */
export function validateIsFunction(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (typeof value !== 'function') {
            throw new Error(`${key} - ${customMessage || 'Value is not a function'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are valid Dates and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not a valid Date
 */
export function validateIsDate(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (!(value instanceof Date) || isNaN(value.getTime())) {
            throw new Error(`${key} - ${customMessage || 'Value is not a valid Date'}`);
        }
    }
    return variables;
}

/**
 * Validates that all variables are symbols and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is not a symbol
 */
export function validateIsSymbol(variables, customMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (typeof value !== 'symbol') {
            throw new Error(`${key} - ${customMessage || 'Value is not a symbol'}`);
        }
    }
    return variables;
}

/** @type {import('./types.js').ValidationUtils} */
export const ValidationUtils = {
  validateIsNotUndefined,
  validateIsNotNull,
  validateIsNotNullish,
  validateIsString,
  validateIsNumber,
  validateIsBoolean,
  validateIsObject,
  validateIsArray,
  validateIsFunction,
  validateIsDate,
  validateIsSymbol,
};