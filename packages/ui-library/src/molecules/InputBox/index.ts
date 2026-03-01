/**
 * Input Box Component Export - Enterprise Architecture
 * 
 * Clean barrel export for InputBox component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './InputBox';

// Interface exports
export type {
  IInputBoxProps,
  IInputBoxStyleConfig,
  IInputBoxState,
  ValidationRule
} from './interfaces';

// Style exports
export {
  createInputBoxStyles,
  createInputContainerStyles,
  createInputLabelStyles,
  createInputFieldStyles,
  createLeftSectionStyles,
  createRightSectionStyles,
  createClearButtonStyles,
  createPasswordToggleStyles,
  createHelperTextStyles,
  createErrorTextStyles,
  createCharCountStyles,
  createResponsiveStyles
} from './styles';

// Import component for static validation rules access
import InputBoxComponent from './InputBox';

// Export static validation rules
export const validationRules = InputBoxComponent.validationRules;
