/**
 * Checks all variables against a condition and throws if any fail.
 * @param {object} variables - Object of variables to check
 * @param {function} condition - The condition function (returns true if valid)
 * @param {string} defaultMessage - The error message prefix
 * @throws {Error} If any variable fails the condition
 */
export function assertAllConditions(variables, condition, defaultMessage) {
    for (const [key, value] of Object.entries(variables)) {
        if (!condition(value)) {
            throw new Error(`${key} - ${defaultMessage}`);
        }
    }
}

function generateMessage(defaultMessage, variableName) {
    return variableName ? `${variableName} - ${defaultMessage}` : defaultMessage;
}

/**
 * Asserts that a condition is truthy.
 * @param {*} condition - The condition to check
 * @param {string} defaultMessage - The error message
 * @param {string} [variableName] - Optional variable name for the error message
 * @throws {Error} If the condition is falsy
 */
export function assertCondition(condition, defaultMessage, variableName) {
    if (!condition) {
        throw new Error(generateMessage(defaultMessage, variableName));
    }
}

/**
 * Asserts all variables match a type guard.
 * @param {object} variables - Object of variables to check
 * @param {function} typeGuard - The type guard function
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable fails the type guard
 */
export function assertTypeOfObject(variables, typeGuard, customMessage) {
    assertAllConditions(variables, typeGuard, customMessage || 'Value does not match the required type');
}

/**
 * Asserts all variables match a schema of type guards.
 * @param {object} variables - Object of variables to check
 * @param {object} schema - Object mapping keys to type guard functions
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable fails its schema validation
 */
export function assertTypeOfObjectWithSchema(variables, schema, customMessage) {
    for (const [key, validate] of Object.entries(schema)) {
        if (key in variables) {
            const value = variables[key];
            if (!validate(value)) {
                throw new Error(`${String(key)} - ${customMessage || 'Value does not match the required type'}`);
            }
        } else {
            throw new Error(`${String(key)} - Key does not exist in the provided object.`);
        }
    }
}

/**
 * Asserts that none of the variables are undefined.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is undefined
 */
export function assertIsNotUndefined(variables, customMessage) {
    assertAllConditions(variables, (value) => value !== undefined, customMessage || 'Value is undefined');
}

/**
 * Asserts that all variables are strings.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not a string
 */
export function assertIsString(variables, customMessage) {
    assertTypeOfObject(variables, (value) => typeof value === 'string', customMessage || 'Value is not a string');
}

/**
 * Asserts that all variables are numbers.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not a number
 */
export function assertIsNumber(variables, customMessage) {
    assertTypeOfObject(variables, (value) => typeof value === 'number', customMessage || 'Value is not a number');
}

/**
 * Asserts that none of the variables are null.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is null
 */
export function assertIsNotNull(variables, customMessage) {
    assertAllConditions(variables, (value) => value !== null, customMessage || 'Value is null');
}

/**
 * Asserts that none of the variables are null or undefined.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is nullish
 */
export function assertIsNotNullish(variables, customMessage) {
    assertAllConditions(variables, (value) => value !== null && value !== undefined, customMessage || 'Value is nullish');
}

/**
 * Asserts that all variables are booleans.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not a boolean
 */
export function assertIsBoolean(variables, customMessage) {
    assertAllConditions(variables, (value) => typeof value === 'boolean', customMessage || 'Value is not a boolean');
}

/**
 * Asserts that all variables are objects (non-null).
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not an object
 */
export function assertIsObject(variables, customMessage) {
    assertAllConditions(variables, (value) => typeof value === 'object' && value !== null, customMessage || 'Value is not an object');
}

/**
 * Asserts that all variables are arrays.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not an array
 */
export function assertIsArray(variables, customMessage) {
    assertAllConditions(variables, (value) => Array.isArray(value), customMessage || 'Value is not an array');
}

/**
 * Asserts that all variables are functions.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not a function
 */
export function assertIsFunction(variables, customMessage) {
    assertAllConditions(variables, (value) => typeof value === 'function', customMessage || 'Value is not a function');
}

/**
 * Asserts that all variables are valid Date objects.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not a valid Date
 */
export function assertIsDate(variables, customMessage) {
    assertAllConditions(variables, (value) => value instanceof Date && !isNaN(value.getTime()), customMessage || 'Value is not a valid Date');
}

/**
 * Asserts that all variables are symbols.
 * @param {object} variables - Object of variables to check
 * @param {string} [customMessage] - Custom error message
 * @throws {Error} If any variable is not a symbol
 */
export function assertIsSymbol(variables, customMessage) {
    assertAllConditions(variables, (value) => typeof value === 'symbol', customMessage || 'Value is not a symbol');
}
