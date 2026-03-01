/**
 * Modal Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Modal component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Modal';

// Interface exports
export type {
  IModalProps,
  IModalStyleConfig,
  IModalState,
  ModalSize,
  ModalVariant
} from './interfaces';

// Style exports
export {
  createModalStyles,
  createBackdropStyles,
  createResponsiveStyles
} from './styles';
