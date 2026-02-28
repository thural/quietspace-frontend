/**
 * Modal Organism Interfaces
 * 
 * Type definitions for the Modal organism component
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Modal size options
 */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Modal position options
 */
export type ModalPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

/**
 * Modal animation state
 */
export type ModalAnimationState = 'entering' | 'entered' | 'exiting' | 'exited';

/**
 * Modal action interface
 */
export interface IModalAction {
  /** Action key */
  key: string;
  /** Action label */
  label: string;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Whether action is disabled */
  disabled?: boolean;
  /** Action icon */
  icon?: ReactNode;
  /** Click handler */
  onClick: () => void;
}

/**
 * Modal component props interface
 */
export interface IModalProps {
  /** Whether modal is open */
  open?: boolean;

  /** Whether modal is open (alias for open) */
  isOpen?: boolean;

  /** Modal title */
  title?: ReactNode;

  /** Modal content */
  children: ReactNode;

  /** Modal footer content */
  footer?: ReactNode;

  /** Modal actions */
  actions?: IModalAction[];

  /** Modal size */
  size?: ModalSize;

  /** Modal position */
  position?: ModalPosition;

  /** Whether to show overlay */
  showOverlay?: boolean;

  /** Whether to show backdrop blur */
  backdropBlur?: boolean | 'sm' | 'md' | 'lg';

  /** Whether to close on overlay click */
  closeOnOverlayClick?: boolean;

  /** Whether to close on outside click */
  closeOnOutsideClick?: boolean;

  /** Whether to close on escape key */
  closeOnEscape?: boolean;

  /** Whether to show close button */
  showCloseButton?: boolean;

  /** Close button aria label */
  closeAriaLabel?: string;

  /** Custom close icon */
  closeIcon?: ReactNode;

  /** Whether modal is draggable */
  draggable?: boolean;

  /** Whether modal is resizable */
  resizable?: boolean;

  /** Custom z-index */
  zIndex?: number;

  /** Custom CSS class name */
  className?: string;

  /** Theme tokens object */
  theme?: ThemeTokens;

  /** Open handler */
  onOpen?: () => void;

  /** Close handler */
  onClose?: () => void;

  /** Before close handler (can prevent close) */
  onBeforeClose?: () => boolean | Promise<boolean>;

  /** After close handler */
  onAfterClose?: () => void;

  /** Animation state change handler */
  onAnimationStateChange?: (state: ModalAnimationState) => void;

  /** Test ID for testing */
  testId?: string;
}

/**
 * Modal component state interface
 */
export interface IModalState {
  /** Animation state */
  animationState: ModalAnimationState;
  /** Is mounted */
  isMounted: boolean;
  /** Previous open state */
  wasOpen: boolean;
}
