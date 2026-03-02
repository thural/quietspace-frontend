/**
 * Modal Component Interface
 * 
 * Enterprise-grade interface for modal component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0 - Consolidated with organism features
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Modal size types
 */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Modal variant types
 */
export type ModalVariant = 'default' | 'centered' | 'edge' | 'fullscreen';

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
 * Consolidates features from molecules and organisms Modal implementations
 */
export interface IModalProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Modal visibility state */
  isOpen: boolean;
  /** Modal open state (alias for isOpen) */
  open?: boolean;
  /** Modal size for responsive design */
  size?: ModalSize;
  /** Modal variant for visual styling */
  variant?: ModalVariant;
  /** Modal position */
  position?: ModalPosition;
  /** Modal title */
  title?: string | ReactNode;
  /** Modal content */
  children?: ReactNode;
  /** Modal footer content */
  footer?: ReactNode;
  /** Modal actions */
  actions?: IModalAction[];
  /** Modal close button */
  closeable?: boolean;
  /** Modal backdrop click to close */
  backdropCloseable?: boolean;
  /** Modal escape key to close */
  escapeCloseable?: boolean;
  /** Modal centered content */
  centered?: boolean;
  /** Modal scrollable content */
  scrollable?: boolean;
  /** Modal animation */
  animated?: boolean;
  /** Modal show close button */
  showCloseButton?: boolean;
  /** Custom close button icon */
  closeButtonIcon?: ReactNode;
  /** Close button aria label */
  closeAriaLabel?: string;
  /** Custom close icon */
  closeIcon?: ReactNode;
  /** Modal backdrop blur */
  backdropBlur?: boolean | 'sm' | 'md' | 'lg';
  /** Modal backdrop opacity */
  backdropOpacity?: number;
  /** Whether to show overlay */
  showOverlay?: boolean;
  /** Whether to close on overlay click */
  closeOnOverlayClick?: boolean;
  /** Whether to close on outside click */
  closeOnOutsideClick?: boolean;
  /** Whether to close on escape key */
  closeOnEscape?: boolean;
  /** Modal z-index */
  zIndex?: number;
  /** Modal max width */
  maxWidth?: string | number;
  /** Modal max height */
  maxHeight?: string | number;
  /** Modal padding */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  /** Modal border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Whether modal is draggable */
  draggable?: boolean;
  /** Whether modal is resizable */
  resizable?: boolean;
  /** Modal close handler */
  onClose?: () => void;
  /** Modal after close handler */
  onAfterClose?: () => void;
  /** Modal before open handler */
  onBeforeOpen?: () => void;
  /** Modal after open handler */
  onAfterOpen?: () => void;
  /** Open handler */
  onOpen?: () => void;
  /** Before close handler (can prevent close) */
  onBeforeClose?: () => boolean | Promise<boolean>;
  /** Animation state change handler */
  onAnimationStateChange?: (state: ModalAnimationState) => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom modal ID */
  id?: string;
  /** Modal aria label for accessibility */
  ariaLabel?: string;
  /** Modal aria described by */
  ariaDescribedBy?: string;
  /** Modal aria modal */
  ariaModal?: boolean;
  /** Whether modal should trap focus */
  trapFocus?: boolean;
  /** Modal initial focus selector */
  initialFocus?: string;
  /** Modal restore focus */
  restoreFocus?: boolean;
  /** Whether modal should be persistent */
  persistent?: boolean;
  /** Whether modal should block scrolling */
  blockScroll?: boolean;
}

/**
 * Modal style configuration interface
 */
export interface IModalStyleConfig {
  /** Modal size */
  size?: ModalSize;
  /** Modal variant */
  variant?: ModalVariant;
  /** Open modifier */
  isOpen?: boolean;
  /** Centered modifier */
  centered?: boolean;
  /** Scrollable modifier */
  scrollable?: boolean;
  /** Animated modifier */
  animated?: boolean;
  /** Radius modifier */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Padding modifier */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Modal component state interface
 */
export interface IModalState {
  /** Whether modal is mounted */
  isMounted: boolean;
  /** Whether modal is animating */
  isAnimating: boolean;
  /** Whether modal is visible */
  isVisible: boolean;
  /** Whether backdrop is clicked */
  isBackdropClicked: boolean;
  /** Whether escape key is pressed */
  isEscapePressed: boolean;
  /** Animation state */
  animationState: ModalAnimationState;
  /** Previous open state */
  wasOpen: boolean;
}

export default IModalProps;
