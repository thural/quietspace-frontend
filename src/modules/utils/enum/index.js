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