/**
 * Toast Organism Interfaces
 * 
 * Type definitions for the Toast organism component
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Toast type options
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Toast position options
 */
export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * Toast item interface
 */
export interface IToastItem {
  /** Toast unique key */
  key: string;
  /** Toast type */
  type: ToastType;
  /** Toast title */
  title?: string;
  /** Toast message */
  message: string;
  /** Toast duration in milliseconds */
  duration?: number;
  /** Show close button */
  closable?: boolean;
  /** Show progress bar */
  showProgress?: boolean;
  /** Custom icon */
  icon?: ReactNode;
  /** Custom action */
  action?: {
    label: string;
    onClick: () => void;
  };
  /** Whether toast is paused (hover) */
  paused?: boolean;
  /** Creation timestamp */
  createdAt?: number;
}

/**
 * Toast component props interface
 */
export interface IToastProps {
  /** Toast items to display */
  toasts?: IToastItem[];

  /** Container position */
  position?: ToastPosition;

  /** Maximum number of toasts to display */
  maxToasts?: number;

  /** Whether to show close button on all toasts */
  showCloseButton?: boolean;

  /** Whether to show progress bar on all toasts */
  showProgress?: boolean;

  /** Default toast duration */
  defaultDuration?: number;

  /** Container spacing */
  spacing?: 'xs' | 'sm' | 'md' | 'lg';

  /** Container z-index */
  zIndex?: number;

  /** Whether to pause on hover */
  pauseOnHover?: boolean;

  /** Custom CSS class name */
  className?: string;

  /** Theme tokens object */
  theme?: ThemeTokens;

  /** Toast add handler */
  onAdd?: (toast: Omit<IToastItem, 'key' | 'createdAt'>) => string;

  /** Toast remove handler */
  onRemove?: (key: string) => void;

  /** Toast clear all handler */
  onClearAll?: () => void;

  /** Test ID for testing */
  testId?: string;
}

/**
 * Toast component state interface
 */
export interface IToastState {
  /** Internal toast queue */
  toastQueue: IToastItem[];
  /** Next toast key */
  nextKey: number;
}
