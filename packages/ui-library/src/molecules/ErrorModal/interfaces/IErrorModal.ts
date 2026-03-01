/**
 * Error Modal Component Interface
 * 
 * Enterprise-grade interface for error modal display component
 * with overlay functionality and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Error data interface for modal
 */
export interface ModalErrorData {
  /** Error message */
  message: string;
  /** Error code or identifier */
  code?: string;
  /** Error severity level */
  severity?: 'info' | 'warning' | 'error' | 'critical';
  /** Error details or stack trace */
  details?: string;
  /** Timestamp when error occurred */
  timestamp?: string;
  /** Suggested actions for recovery */
  suggestedActions?: string[];
}

/**
 * Error Modal component props interface
 */
export interface IErrorModalProps {
  /** Error data to display */
  error: ModalErrorData;
  
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  
  /** Component size for responsive design */
  size?: ComponentSize;
  
  /** Modal variant for visual styling */
  variant?: 'default' | 'fullscreen' | 'compact';
  
  /** Show close button */
  showClose?: boolean;
  
  /** Show error icon */
  showIcon?: boolean;
  
  /** Show suggested actions */
  showActions?: boolean;
  
  /** Modal visibility state */
  isOpen: boolean;
  
  /** Additional CSS class name */
  className?: string;
  
  /** Test ID for testing purposes */
  testId?: string;
  
  /** Close button click handler */
  onClose?: () => void;
  
  /** Action button click handler */
  onAction?: (action: string) => void;
  
  /** Modal backdrop click handler */
  onBackdropClick?: () => void;
  
  /** Escape key press handler */
  onEscape?: () => void;
}

/**
 * Error Modal style configuration interface
 */
export interface IErrorModalStyleConfig {
  /** Component size */
  size?: ComponentSize;
  
  /** Modal variant */
  variant?: 'default' | 'fullscreen' | 'compact';
  
  /** Show close button modifier */
  showClose?: boolean;
  
  /** Show icon modifier */
  showIcon?: boolean;
  
  /** Show actions modifier */
  showActions?: boolean;
  
  /** Open state modifier */
  isOpen?: boolean;
}

/**
 * Error Modal component state interface
 */
export interface IErrorModalState {
  /** Error state for error handling */
  error?: Error | null;
}

export default IErrorModalProps;
