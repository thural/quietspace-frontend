/**
 * Modal Component Export - Revolutionary Enhanced Tree-Shakable Architecture
 * 
 * Revolutionary barrel export for atomic Modal components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Enhanced Tree-Shakable Architecture
 */

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseModal } from './Modal.base';
export { default as InteractiveModal } from './Modal.interactive';
export { default as AnimatedModal } from './Modal.animated';
export { default as DataModal } from './Modal.data';

// Unified component - Most common features (NEW)
export { default as Modal } from './Modal.unified';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBaseModalProps,
  ModalVariant,
  ModalSize,
  ModalPosition
} from './interfaces/IModal.base';
export type { IInteractiveModalProps } from './interfaces/IModal.interactive';
export type { IAnimatedModalProps } from './interfaces/IModal.animated';
export type {
  IDataModalProps,
  IModalDataState,
  ModalDataFetchCallback
} from './interfaces/IModal.data';

// Unified component interfaces (NEW)
export type { IModalProps, IModalState } from './Modal.unified';
