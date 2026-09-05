/**
 * Gets an item from localStorage with JSON parsing
 * @param {string} key - The key to retrieve
 * @param {*} [defaultValue] - Default value if key not found
 * @returns {*} The parsed value or default
 */
export function get(key, defaultValue = undefined) {
  try {
    const item = localStorage.getItem(key);
    return item === null ? defaultValue : JSON.parse(item);
  } catch {
    return defaultValue;
  }
}

/**
 * Sets an item in localStorage with JSON stringification
 * @param {string} key - The key to set
 * @param {*} value - The value to store
 */
export function set(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota exceeded errors
  }
}

/**
 * Removes an item from localStorage
 * @param {string} key - The key to remove
 */
export function remove(key) {
  localStorage.removeItem(key);
}

/**
 * Clears all items from localStorage
 */
export function clear() {
  localStorage.clear();
}

/**
 * Gets an item from sessionStorage with JSON parsing
 * @param {string} key - The key to retrieve
 * @param {*} [defaultValue] - Default value if key not found
 * @returns {*} The parsed value or default
 */
export function getSession(key, defaultValue = undefined) {
  try {
    const item = sessionStorage.getItem(key);
    return item === null ? defaultValue : JSON.parse(item);
  } catch {
    return defaultValue;
  }
}

/**
 * Sets an item in sessionStorage with JSON stringification
 * @param {string} key - The key to set
 * @param {*} value - The value to store
 */
export function setSession(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota exceeded errors
  }
}

/**
 * Removes an item from sessionStorage
 * @param {string} key - The key to remove
 */
export function removeSession(key) {
  sessionStorage.removeItem(key);
}