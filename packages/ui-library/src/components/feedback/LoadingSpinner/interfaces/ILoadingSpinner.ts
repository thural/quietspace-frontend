/**
 * LoadingSpinner Component Interface
 * 
 * Defines the contract for the LoadingSpinner component with enterprise-grade
 * loading animation functionality including size variants, color options, and
 * accessibility features.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import { GenericWrapperWithRef } from '../../../types';

/**
 * LoadingSpinner component props interface
 */
export interface ILoadingSpinnerProps extends GenericWrapperWithRef {
  /** Spinner visibility state */
  visible?: boolean;
  /** Spinner size variant */
  size?: 'small' | 'medium' | 'large' | 'xlarge' | number;
  /** Spinner color variant */
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  /** Custom size value */
  customSize?: string;
  /** Custom color value */
  customColor?: string;
  /** Animation duration in milliseconds */
  duration?: number;
  /** Show spinner label */
  showLabel?: boolean;
  /** Custom label text */
  label?: string;
  /** Label position */
  labelPosition?: 'top' | 'bottom' | 'left' | 'right';
  /** Animation type */
  animation?: 'spin' | 'pulse' | 'bounce' | 'dots';
  /** Enable backdrop */
  backdrop?: boolean;
  /** Backdrop opacity */
  backdropOpacity?: number;
  /** Center spinner in container */
  center?: boolean;
  /** Full screen overlay */
  fullscreen?: boolean;
  /** Custom CSS class for spinner container */
  containerClassName?: string;
  /** Custom CSS class for spinner element */
  spinnerClassName?: string;
  /** Custom CSS class for label */
  labelClassName?: string;
  /** Loading state callback */
  onLoadingStart?: () => void;
  /** Loading complete callback */
  onLoadingComplete?: () => void;
  /** Test ID for testing */
  testId?: string;
  /** ARIA label for accessibility */
  ariaLabel?: string;
  /** Role for accessibility */
  role?: string;
}
