/**
 * Error Toast Component Export - Enterprise Architecture
 * 
 * Clean barrel export for ErrorToast component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './ErrorToast';

// Interface exports
export type {
  ToastErrorData,
  IErrorToastProps,
  IErrorToastStyleConfig,
  IErrorToastState
} from './interfaces';

// Style exports
export {
  createErrorToastStyles,
  createToastIconStyles,
  createToastContentStyles,
  createToastMessageStyles,
  createCloseButtonStyles,
  createProgressStyles,
  createResponsiveStyles
} from './styles';
