/**
 * Error State Types
 * 
 * Type definitions for the ErrorState molecule component.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Error State Props
 */
export interface IErrorStateProps {
  /** Theme tokens */
  theme?: ThemeTokens;
  /** Error message to display */
  message: string;
  /** Error title */
  title?: string;
  /** Error variant */
  variant?: 'default' | 'critical' | 'warning' | 'subtle';
  /** Error size */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom error icon */
  icon?: ReactNode;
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
 * Error State Variant
 */
export type ErrorStateVariant = 'default' | 'critical' | 'warning' | 'subtle';

/**
 * Error State Size
 */
export type ErrorStateSize = 'sm' | 'md' | 'lg';

/**
 * Error Action
 */
export interface IErrorAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'outline';
  /** Action click handler */
  onClick: () => void;
}

/**
 * Error State Config
 */
export interface IErrorStateConfig {
  /** Default variant */
  defaultVariant?: ErrorStateVariant;
  /** Default size */
  defaultSize?: ErrorStateSize;
  /** Default retry text */
  defaultRetryText?: string;
  /** Show retry by default */
  defaultShowRetry?: boolean;
  /** Show dismiss by default */
  defaultShowDismiss?: boolean;
}
