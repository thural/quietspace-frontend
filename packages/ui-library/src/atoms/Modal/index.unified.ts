/**
 * Unified Modal Component Index - Consolidated
 * 
 * Consolidates exports from all modal implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Modal } from './Modal.unified';
export type { 
  IModalProps, 
  IModalState, 
  IModalAction, 
  ModalSize, 
  ModalPosition, 
  ModalAnimationState 
} from './Modal.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as ModalStyled } from '../../components/feedback/ModalStyled/ModalStyled';
export { default as ModalOrganism } from '../../organisms/Modal/Modal';

// Default export for convenience
export { default } from './Modal.unified';
