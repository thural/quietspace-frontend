/**
 * Error Alert Component Export - Enterprise Architecture
 * 
 * Clean barrel export for ErrorAlert component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './ErrorAlert';

// Interface exports
export type {
  ErrorData,
  IErrorAlertProps,
  IErrorAlertStyleConfig,
  IErrorAlertState
} from './interfaces';

// Style exports
export {
  createErrorAlertStyles,
  createErrorIconStyles,
  createErrorContentStyles,
  createErrorMessageStyles,
  createErrorDetailsStyles,
  createDismissButtonStyles,
  createResponsiveStyles
} from './styles';
