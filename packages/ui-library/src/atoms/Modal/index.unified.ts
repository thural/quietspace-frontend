/**
 * Unified Modal Component Index - Consolidated
 * 
 * Consolidates exports from all modal implementations into a single
 * comprehensive index with clean exports.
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

// Default export for convenience
export { default } from './Modal.unified';
