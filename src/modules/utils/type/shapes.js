/**
 * Checks if a value is a plain object (not array, not null, not class instance)
 * @param {*} value - The value to check
 * @returns {boolean} True if plain object
 */
export function isPlainObject(value) {
  if (typeof value !== 'object' || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Checks if an object has all the specified keys
 * @param {object} obj - The object to check
 * @param {...string} keys - The keys to check for
 * @returns {boolean} True if all keys exist
 */
export function hasKeys(obj, ...keys) {
  if (!isPlainObject(obj)) return false;
  return keys.every(key => Object.prototype.hasOwnProperty.call(obj, key));
}

/**
 * Checks if a value is an empty object/array/string
 * @param {*} value - The value to check
 * @returns {boolean} True if empty
 */
export function isEmpty(value) {
  if (value == null) return true;
  if (Array.isArray(value) || typeof value === 'string') return value.length === 0;
  if (isPlainObject(value)) return Object.keys(value).length === 0;
  return false;
}