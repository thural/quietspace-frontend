/**
 * Error Toast Component Interface
 * 
 * Enterprise-grade interface for error toast notification component
 * with auto-dismiss functionality and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Toast error data interface
 */
export interface ToastErrorData {
  /** Error message */
  message: string;
  /** Error code or identifier */
  code?: string;
  /** Error severity level */
  severity?: 'info' | 'warning' | 'error' | 'critical';
  /** Toast position */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  /** Toast duration in milliseconds */
  duration?: number;
}

/**
 * Error Toast component props interface
 */
export interface IErrorToastProps {
  /** Error data to display */
  error: ToastErrorData;
  
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  
  /** Component size for responsive design */
  size?: ComponentSize;
  
  /** Toast variant for visual styling */
  variant?: 'default' | 'filled' | 'outlined';
  
  /** Show close button */
  showClose?: boolean;
  
  /** Show error icon */
  showIcon?: boolean;
  
  /** Show progress bar */
  showProgress?: boolean;
  
  /** Toast visibility state */
  isVisible: boolean;
  
  /** Additional CSS class name */
  className?: string;
  
  /** Test ID for testing purposes */
  testId?: string;
  
  /** Close button click handler */
  onClose?: () => void;
  
  /** Toast click handler */
  onClick?: (error: ToastErrorData) => void;
}

/**
 * Error Toast style configuration interface
 */
export interface IErrorToastStyleConfig {
  /** Component size */
  size?: ComponentSize;
  
  /** Toast variant */
  variant?: 'default' | 'filled' | 'outlined';
  
  /** Show close button modifier */
  showClose?: boolean;
  
  /** Show icon modifier */
  showIcon?: boolean;
  
  /** Show progress modifier */
  showProgress?: boolean;
  
  /** Visible state modifier */
  isVisible?: boolean;
}

/**
 * Error Toast component state interface
 */
export interface IErrorToastState {
  /** Error state for error handling */
  error?: Error | null;
  
  /** Progress percentage for auto-dismiss */
  progress?: number;
}

export default IErrorToastProps;
