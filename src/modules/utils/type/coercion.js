/**
 * Converts a value to string
 * @param {*} value - The value to convert
 * @returns {string} The string value
 */
export function toString(value) {
  return String(value);
}

/**
 * Converts a value to number
 * @param {*} value - The value to convert
 * @returns {number} The number value
 */
export function toNumber(value) {
  const num = Number(value);
  return isNaN(num) ? 0 : num;
}

/**
 * Converts a value to boolean
 * @param {*} value - The value to convert
 * @returns {boolean} The boolean value
 */
export function toBoolean(value) {
  return Boolean(value);
}