/**
 * Button Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Button component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default as Button } from './Button';

// Interface exports
export type {
  IButtonProps,
  IButtonStyleConfig,
  IButtonState,
  ButtonVariant
} from './interfaces';

// Style exports
export {
  createButtonStyles,
  createSpinnerStyles,
  createResponsiveStyles
} from './styles';
