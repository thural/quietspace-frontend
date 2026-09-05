import { ComputedValue } from '../types.js';

/**
 * Create a computed (derived) value.
 * @param {function} getter - Function that returns the computed value
 * @returns {ComputedValue} A new computed value instance
 */
export function createComputed(getter) {
  return new ComputedValue(getter);
}