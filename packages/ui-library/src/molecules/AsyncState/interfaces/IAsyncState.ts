/**
 * Async State Component Interface
 * 
 * Defines the contract for the AsyncState molecule with enterprise-grade
 * functionality including theme integration and state management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { IBaseComponentProps } from '../../../shared/base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Async State types
 */
export type AsyncStateType = 'loading' | 'error' | 'empty' | 'success';

/**
 * Loading state configuration
 */
export interface IAsyncStateLoading {
  /** Loading message to display */
  message?: string;
  /** Loading variant */
  variant?: 'default' | 'subtle' | 'overlay';
  /** Loading size */
  size?: 'sm' | 'md' | 'lg';
  /** Custom skeleton component */
  skeleton?: ReactNode;
  /** Show spinner animation */
  showSpinner?: boolean;
}

/**
 * Error state configuration
 */
export interface IAsyncStateError {
  /** Error message to display */
  message?: string;
  /** Error title */
  title?: string;
  /** Error variant */
  variant?: 'default' | 'critical' | 'warning' | 'subtle';
  /** Error size */
  size?: 'sm' | 'md' | 'lg';
  /** Show retry button */
  showRetry?: boolean;
  /** Retry button text */
  retryText?: string;
  /** Retry callback function */
  onRetry?: () => void;
  /** Show dismiss button */
  showDismiss?: boolean;
  /** Dismiss callback function */
  onDismiss?: () => void;
  /** Additional actions */
  actions?: Array<{
    id: string;
    label: string;
    variant?: 'primary' | 'secondary' | 'outline';
    onClick: () => void;
  }>;
}

/**
 * Empty state configuration
 */
export interface IAsyncStateEmpty {
  /** Empty state message */
  message?: string;
  /** Empty state title */
  title?: string;
  /** Custom icon */
  icon?: ReactNode;
  /** Action button configuration */
  action?: {
    text: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
  };
}

/**
 * Success state configuration
 */
export interface IAsyncStateSuccess {
  /** Success message */
  message?: string;
  /** Success title */
  title?: string;
  /** Custom icon */
  icon?: ReactNode;
  /** Show success animation */
  showAnimation?: boolean;
}

/**
 * Async State Props Interface
 */
export interface IAsyncStateProps extends Omit<IBaseComponentProps, 'ref' | 'id'> {
  /** Current state type */
  state: AsyncStateType;
  /** Loading state configuration */
  loading?: IAsyncStateLoading;
  /** Error state configuration */
  error?: IAsyncStateError;
  /** Empty state configuration */
  empty?: IAsyncStateEmpty;
  /** Success state configuration */
  success?: IAsyncStateSuccess;
  /** Children to render for success state */
  children?: ReactNode;
  /** Theme object for token access */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Custom state renderer */
  customRenderer?: (state: AsyncStateType, config: any) => ReactNode;
}
