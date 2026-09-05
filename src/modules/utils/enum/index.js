import { getEnumValueFromString, getEnumKeys, getEnumValues, isValidEnumValue } from './values.js';
import { hasFlag, setFlag, clearFlag, toggleFlag, combineFlags } from './flags.js';
import { createMockEnumUtils } from './mock.js';

/** @type {import('./types.js').EnumUtils} */
export const EnumUtils = {
  getEnumValueFromString,
  getEnumKeys,
  getEnumValues,
  isValidEnumValue,
  hasFlag,
  setFlag,
  clearFlag,
  toggleFlag,
  combineFlags,
  createMock: createMockEnumUtils,
};

export { 
  getEnumValueFromString, 
  getEnumKeys, 
  getEnumValues, 
  isValidEnumValue 
} from './values.js';
export { 
  hasFlag, 
  setFlag, 
  clearFlag, 
  toggleFlag, 
  combineFlags 
} from './flags.js';

export default EnumUtils;

/**
 * Register EnumUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerEnumUtils(registry) {
  registry.register('enumUtils', EnumUtils);
}