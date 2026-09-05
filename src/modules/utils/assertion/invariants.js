/**
 * Asserts that a condition is true, otherwise throws with the given message.
 * @param {boolean} condition - The condition to assert
 * @param {string} [message='Invariant violation'] - The error message
 * @throws {Error} If condition is falsy
 */
export function invariant(condition, message = 'Invariant violation') {
  if (!condition) {
    throw new Error(message);
  }
}

/**
 * Marks code as unreachable. Throws if reached.
 * @param {string} [message='Unreachable code reached'] - The error message
 * @throws {Error} Always throws
 */
export function unreachable(message = 'Unreachable code reached') {
  throw new Error(message);
}