/**
 * Error Modal Component Export - Enterprise Architecture
 * 
 * Clean barrel export for ErrorModal component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './ErrorModal';

// Interface exports
export type {
  ModalErrorData,
  IErrorModalProps,
  IErrorModalStyleConfig,
  IErrorModalState
} from './interfaces';

// Style exports
export {
  createErrorModalStyles,
  createModalContentStyles,
  createModalHeaderStyles,
  createModalTitleStyles,
  createModalBodyStyles,
  createErrorMessageStyles,
  createErrorDetailsStyles,
  createModalActionsStyles,
  createActionButtonStyles,
  createCloseButtonStyles,
  createResponsiveStyles
} from './styles';
