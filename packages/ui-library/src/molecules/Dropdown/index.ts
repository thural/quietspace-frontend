/**
 * Dropdown Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Dropdown component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Dropdown';

// Interface exports
export type {
  IDropdownProps,
  IDropdownStyleConfig,
  IDropdownState,
  IDropdownOption,
  IDropdownGroup,
  DropdownVariant,
  DropdownPosition,
  DropdownTrigger
} from './interfaces';

// Style exports
export {
  createDropdownStyles,
  createResponsiveStyles,
  createDropdownAnimations
} from './styles';
