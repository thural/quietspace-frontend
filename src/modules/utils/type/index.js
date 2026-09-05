import { isComment, isUserProfile, isRepost } from './guards.js';
import { toString, toNumber, toBoolean } from './coercion.js';
import { isPlainObject, hasKeys, isEmpty } from './shapes.js';
import { createMockTypeUtils } from './mock.js';

/** @type {import('./types.js').TypeUtils} */
export const TypeUtils = {
  isComment,
  isUserProfile,
  isRepost,
  toString,
  toNumber,
  toBoolean,
  isPlainObject,
  hasKeys,
  isEmpty,
  createMock: createMockTypeUtils,
};

// Also export individual functions for named imports
export { isComment, isUserProfile, isRepost } from './guards.js';
export { toString, toNumber, toBoolean } from './coercion.js';
export { isPlainObject, hasKeys, isEmpty } from './shapes.js';

export default TypeUtils;

/**
 * Register TypeUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerTypeUtils(registry) {
  registry.register('typeUtils', TypeUtils);
}