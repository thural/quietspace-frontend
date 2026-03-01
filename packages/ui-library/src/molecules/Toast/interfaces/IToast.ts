/**
 * Toast Component Interface
 * 
 * Enterprise-grade interface for toast notification component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Toast variant types
 */
export type ToastVariant = 'success' | 'error' | 'warning' | 'info' | 'default';

/**
 * Toast position types
 */
export type ToastPosition = 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';

/**
 * Toast component props interface
 */
export interface IToastProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Toast visibility state */
  isOpen: boolean;
  /** Toast variant for visual styling */
  variant?: ToastVariant;
  /** Toast size for responsive design */
  size?: ComponentSize;
  /** Toast title */
  title?: string | ReactNode;
  /** Toast message content */
  message?: string | ReactNode;
  /** Toast description/subtitle */
  description?: string | ReactNode;
  /** Toast position on screen */
  position?: ToastPosition;
  /** Auto dismiss time in milliseconds */
  autoClose?: boolean;
  /** Auto dismiss duration */
  duration?: number;
  /** Show close button */
  showCloseButton?: boolean;
  /** Custom close button icon */
  closeButtonIcon?: ReactNode;
  /** Show progress bar for auto-dismiss */
  showProgress?: boolean;
  /** Toast is persistent (no auto-dismiss) */
  persistent?: boolean;
  /** Toast is clickable */
  clickable?: boolean;
  /** Toast click handler */
  onClick?: () => void;
  /** Toast close handler */
  onClose?: () => void;
  /** Toast after close handler */
  onAfterClose?: () => void;
  /** Toast before open handler */
  onBeforeOpen?: () => void;
  /** Toast after open handler */
  onAfterOpen?: () => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom toast ID */
  id?: string;
  /** Toast aria label for accessibility */
  ariaLabel?: string;
  /** Toast aria described by */
  ariaDescribedBy?: string;
  /** Toast aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
  /** Toast z-index */
  zIndex?: number;
  /** Toast max width */
  maxWidth?: string | number;
  /** Toast animation duration */
  animationDuration?: number;
}

/**
 * Toast style configuration interface
 */
export interface IToastStyleConfig {
  /** Toast variant */
  variant?: ToastVariant;
  /** Toast size */
  size?: ComponentSize;
  /** Toast position */
  position?: ToastPosition;
  /** Open modifier */
  isOpen?: boolean;
  /** Show progress modifier */
  showProgress?: boolean;
  /** Clickable modifier */
  clickable?: boolean;
  /** Animation duration */
  animationDuration?: number;
}

/**
 * Toast component state interface
 */
export interface IToastState {
  /** Whether toast is mounted */
  isMounted: boolean;
  /** Whether toast is animating */
  isAnimating: boolean;
  /** Whether toast is visible */
  isVisible: boolean;
  /** Progress percentage for auto-dismiss */
  progress: number;
  /** Whether toast is hovered */
  isHovered: boolean;
  /** Remaining time for auto-dismiss */
  remainingTime: number;
}

export default IToastProps;
