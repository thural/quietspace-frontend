/**
 * Retrieves the corresponding enum value from a string representation.
 * @param {object} enumType - The enum object to search
 * @param {string} stringValue - The string key to look up
 * @returns {*} The enum value
 * @throws {Error} If the enum value is not present
 */
export function getEnumValueFromString(enumType, stringValue) {
  const enumKeys = Object.keys(enumType);
  const enumValues = Object.values(enumType);

  const index = enumKeys.indexOf(stringValue);
  if (index !== -1) {
    return enumValues[index];
  } else {
    throw new Error("enum value is not present");
  }
}

/**
 * Gets all keys of an enum
 * @param {object} enumType - The enum object
 * @returns {string[]} Array of enum keys
 */
export function getEnumKeys(enumType) {
  return Object.keys(enumType);
}

/**
 * Gets all values of an enum
 * @param {object} enumType - The enum object
 * @returns {*[]} Array of enum values
 */
export function getEnumValues(enumType) {
  return Object.values(enumType);
}

/**
 * Checks if a value is a valid enum value
 * @param {object} enumType - The enum object
 * @param {*} value - The value to check
 * @returns {boolean} True if valid enum value
 */
export function isValidEnumValue(enumType, value) {
  return Object.values(enumType).includes(value);
}