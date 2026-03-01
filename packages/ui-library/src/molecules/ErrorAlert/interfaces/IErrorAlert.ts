/**
 * Error Alert Component Interface
 * 
 * Enterprise-grade interface for error alert display component
 * with dismissible functionality and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Error data interface
 */
export interface ErrorData {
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
}

/**
 * Error Alert component props interface
 */
export interface IErrorAlertProps {
  /** Error data to display */
  error: ErrorData;

  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;

  /** Component size for responsive design */
  size?: ComponentSize;

  /** Alert variant for visual styling */
  variant?: 'default' | 'filled' | 'outlined';

  /** Show dismiss button */
  showDismiss?: boolean;

  /** Show error icon */
  showIcon?: boolean;

  /** Auto-dismiss after delay */
  autoDismiss?: boolean;

  /** Auto-dismiss delay in milliseconds */
  autoDismissDelay?: number;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing purposes */
  testId?: string;

  /** Dismiss button click handler */
  onDismiss?: () => void;

  /** Alert click handler */
  onClick?: (error: ErrorData) => void;
}

/**
 * Error Alert style configuration interface
 */
export interface IErrorAlertStyleConfig {
  /** Component size */
  size?: ComponentSize;

  /** Alert variant */
  variant?: 'default' | 'filled' | 'outlined';

  /** Show dismiss button modifier */
  showDismiss?: boolean;

  /** Show icon modifier */
  showIcon?: boolean;

  /** Auto-dismiss modifier */
  autoDismiss?: boolean;

  /** Hover state modifier */
  isHovered?: boolean;

  /** Focus state modifier */
  hasFocus?: boolean;
}

/**
 * Error Alert component state interface
 */
export interface IErrorAlertState {
  /** Error state for error handling */
  error?: Error | null;
}

export default IErrorAlertProps;
