/**
 * Toast Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Toast component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Toast';

// Interface exports
export type {
  IToastProps,
  IToastStyleConfig,
  IToastState,
  ToastVariant,
  ToastPosition
} from './interfaces';

// Style exports
export {
  createToastStyles,
  createContainerStyles,
  createResponsiveStyles
} from './styles';
