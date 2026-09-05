import { Signal, ComputedValue } from '../types.js';

/**
 * Create a reactive signal.
 * @param {*} [initialValue] - Initial signal value
 * @returns {Signal} A new signal instance
 */
export function createSignal(initialValue) {
  return new Signal(initialValue);
}

/**
 * Create a derived/computed signal.
 * @param {function} getter - Function that returns the computed value
 * @returns {ComputedValue} A new computed value instance
 */
export function createComputed(getter) {
  return new ComputedValue(getter);
}