/**
 * Modal Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Modal components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseModal } from './Modal.base';
export { default as InteractiveModal } from './Modal.interactive';
export { default as AnimatedModal } from './Modal.animated';
export { default as DataModal } from './Modal.data';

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
