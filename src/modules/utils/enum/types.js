/**
 * @typedef {Object} EnumUtils
 * @property {function(object, string): *} getEnumValueFromString
 * @property {function(object): string[]} getEnumKeys
 * @property {function(object): *[]} getEnumValues
 * @property {function(object, *): boolean} isValidEnumValue
 * @property {function(number, number): boolean} hasFlag
 * @property {function(number, number): number} setFlag
 * @property {function(number, number): number} clearFlag
 * @property {function(number, number): number} toggleFlag
 * @property {function(...number): number} combineFlags
 * @property {function(Object=): EnumUtils} createMock
 */