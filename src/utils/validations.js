import {
    assertIsArray,
    assertIsBoolean,
    assertIsDate,
    assertIsFunction,
    assertIsNotNull,
    assertIsNotNullish,
    assertIsNotUndefined,
    assertIsNumber,
    assertIsObject,
    assertIsString,
    assertIsSymbol
} from './assertions';

/**
 * Validates that none of the variables are undefined and returns them.
 * @param {object} variables - Object of variables to validate
 * @param {string} [customMessage] - Custom error message
 * @returns {object} The validated variables
 * @throws {Error} If any variable is undefined
 */
export function validateIsNotUndefined(variables, customMessage) {
    assertIsNotUndefined(variables, customMessage);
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
    assertIsNotNull(variables, customMessage);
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
    assertIsNotNullish(variables, customMessage);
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
    assertIsString(variables, customMessage);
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
    assertIsNumber(variables, customMessage);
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
    assertIsBoolean(variables, customMessage);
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
    assertIsObject(variables, customMessage);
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
    assertIsArray(variables, customMessage);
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
    assertIsFunction(variables, customMessage);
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
    assertIsDate(variables, customMessage);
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
    assertIsSymbol(variables, customMessage);
    return variables;
}
