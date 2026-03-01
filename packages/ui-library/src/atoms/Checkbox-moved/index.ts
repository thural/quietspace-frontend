/**
 * Checkbox Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Checkbox component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default as Checkbox } from './Checkbox';

// Interface exports
export type {
  ICheckboxProps,
  ICheckboxStyleConfig,
  ICheckboxState,
  CheckboxVariant
} from './interfaces';

// Style exports
export {
  createCheckboxStyles,
  createResponsiveStyles,
  createCheckboxAnimations
} from './styles';
