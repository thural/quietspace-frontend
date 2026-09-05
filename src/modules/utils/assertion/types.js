/**
 * @typedef {Object} AssertionUtils
 * @property {function(object, function, string): void} assertAllConditions
 * @property {function(*, string, string=): void} assertCondition
 * @property {function(object, function, string=): void} assertTypeOfObject
 * @property {function(object, object, string=): void} assertTypeOfObjectWithSchema
 * @property {function(object, string=): void} assertIsNotUndefined
 * @property {function(object, string=): void} assertIsString
 * @property {function(object, string=): void} assertIsNumber
 * @property {function(object, string=): void} assertIsNotNull
 * @property {function(object, string=): void} assertIsNotNullish
 * @property {function(object, string=): void} assertIsBoolean
 * @property {function(object, string=): void} assertIsObject
 * @property {function(object, string=): void} assertIsArray
 * @property {function(object, string=): void} assertIsFunction
 * @property {function(object, string=): void} assertIsDate
 * @property {function(object, string=): void} assertIsSymbol
 * @property {function(boolean, string=): void} invariant
 * @property {function(string=): never} unreachable
 * @property {function(Object=): AssertionUtils} createMock
 */