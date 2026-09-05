import { 
  assertAllConditions, 
  assertCondition, 
  assertTypeOfObject, 
  assertTypeOfObjectWithSchema,
  assertIsNotUndefined,
  assertIsString,
  assertIsNumber,
  assertIsNotNull,
  assertIsNotNullish,
  assertIsBoolean,
  assertIsObject,
  assertIsArray,
  assertIsFunction,
  assertIsDate,
  assertIsSymbol,
} from './assert.js';
import { invariant, unreachable } from './invariants.js';
import { createMockAssertionUtils } from './mock.js';

/** @type {import('./types.js').AssertionUtils} */
export const AssertionUtils = {
  assertAllConditions,
  assertCondition,
  assertTypeOfObject,
  assertTypeOfObjectWithSchema,
  assertIsNotUndefined,
  assertIsString,
  assertIsNumber,
  assertIsNotNull,
  assertIsNotNullish,
  assertIsBoolean,
  assertIsObject,
  assertIsArray,
  assertIsFunction,
  assertIsDate,
  assertIsSymbol,
  invariant,
  unreachable,
  createMock: createMockAssertionUtils,
};

// Also export individual functions for named imports
export { 
  assertAllConditions, 
  assertCondition, 
  assertTypeOfObject, 
  assertTypeOfObjectWithSchema,
  assertIsNotUndefined,
  assertIsString,
  assertIsNumber,
  assertIsNotNull,
  assertIsNotNullish,
  assertIsBoolean,
  assertIsObject,
  assertIsArray,
  assertIsFunction,
  assertIsDate,
  assertIsSymbol,
} from './assert.js';
export { invariant, unreachable } from './invariants.js';

export default AssertionUtils;