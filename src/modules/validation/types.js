/**
 * @typedef {Object} ValidationService
 * @property {function(string, Function): void} registerValidator - Register a custom validator function
 * @property {function(string): Function|null} getValidator - Get a registered validator by name
 * @property {function(*, string=): ValidationResult} validateRequired - Validate value is not undefined/null
 * @property {function(*, string=): ValidationResult} validateNotNullish - Validate value is not null/undefined
 * @property {function(*, string=): ValidationResult} validateString - Validate value is a string
 * @property {function(*, string=): ValidationResult} validateNumber - Validate value is a number
 * @property {function(*, string=): ValidationResult} validateObject - Validate value is a non-null object
 * @property {function(*, string=): ValidationResult} validateArray - Validate value is an array
 * @property {function(*, number, string=): ValidationResult} validateMinLength - Validate minimum length
 * @property {function(*, number, string=): ValidationResult} validateMaxLength - Validate maximum length
 * @property {function(*, RegExp, string=): ValidationResult} validatePattern - Validate against regex pattern
 * @property {function(*, string[], string=): ValidationResult} validateEnum - Validate value is in allowed list
 * @property {function(Object[]): ValidationResult} validateAll - Validate all results and combine errors
 * @property {function(Object, Object): FieldValidationResult} validateFields - Validate multiple fields at once
 * @property {function(Object): function(Object): ValidationResult} createSchemaValidator - Create a schema validator function
 * @property {function(string, *): ValidationResult} validateSchema - Validate data using a named schema
 * @property {function(): string[]} getSchemas - Get all available schema names
 * @property {function(Object=): ValidationService} createMock - Create mock instance
 */

/**
 * @typedef {Object} ValidationResult
 * @property {boolean} valid - Whether validation passed
 * @property {string[]} errors - Array of error messages
 * @property {*} [value] - The validated value
 */

/**
 * @typedef {Object} FieldValidationResult
 * @property {boolean} valid - Whether all fields are valid
 * @property {Object} errors - Map of field names to error messages
 * @property {Object} values - Map of field names to validated values
 */

/**
 * @typedef {Object} Schema
 * @property {string} name - Schema name
 * @property {Object} rules - Field rules definition
 */

/**
 * @typedef {Object} Rule
 * @property {*} value - Value to validate
 * @property {Object} [options] - Rule options
 */
