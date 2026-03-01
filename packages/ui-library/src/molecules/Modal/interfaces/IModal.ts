/**
 * Modal Component Interface
 * 
 * Enterprise-grade interface for modal component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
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
 * Modal component props interface
 */
export interface IModalProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Modal visibility state */
  isOpen: boolean;
  /** Modal size for responsive design */
  size?: ModalSize;
  /** Modal variant for visual styling */
  variant?: ModalVariant;
  /** Modal title */
  title?: string | ReactNode;
  /** Modal content */
  children?: ReactNode;
  /** Modal footer content */
  footer?: ReactNode;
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
  /** Modal backdrop blur */
  backdropBlur?: boolean;
  /** Modal backdrop opacity */
  backdropOpacity?: number;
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
  /** Modal close handler */
  onClose?: () => void;
  /** Modal after close handler */
  onAfterClose?: () => void;
  /** Modal before open handler */
  onBeforeOpen?: () => void;
  /** Modal after open handler */
  onAfterOpen?: () => void;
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
}

export default IModalProps;
