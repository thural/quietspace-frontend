/**
 * Radio Component Interface
 * 
 * Enterprise-grade interface for radio component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Radio variant types
 */
export type RadioVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';

/**
 * Radio component props interface
 */
export interface IRadioProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Radio checked state */
  checked?: boolean;
  /** Radio default checked state */
  defaultChecked?: boolean;
  /** Radio variant for visual styling */
  variant?: RadioVariant;
  /** Radio size for responsive design */
  size?: ComponentSize;
  /** Radio is disabled */
  disabled?: boolean;
  /** Radio is loading */
  loading?: boolean;
  /** Radio is read-only */
  readOnly?: boolean;
  /** Radio label */
  label?: ReactNode;
  /** Radio label position */
  labelPosition?: 'left' | 'right';
  /** Radio description */
  description?: ReactNode;
  /** Radio helper text */
  helperText?: ReactNode;
  /** Radio error message */
  error?: string;
  /** Show radio error state */
  showError?: boolean;
  /** Custom checked icon */
  checkedIcon?: ReactNode;
  /** Custom unchecked icon */
  uncheckedIcon?: ReactNode;
  /** Show icons */
  showIcon?: boolean;
  /** Radio change handler */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Radio click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Radio blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Radio focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Radio keydown handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  /** Radio name attribute */
  name?: string;
  /** Radio value attribute */
  value?: string;
  /** Radio form attribute */
  form?: string;
  /** Radio required attribute */
  required?: boolean;
  /** Radio auto-focus */
  autoFocus?: boolean;
  /** Radio tab index */
  tabIndex?: number;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom radio ID */
  id?: string;
  /** Radio aria label for accessibility */
  ariaLabel?: string;
  /** Radio aria described by */
  ariaDescribedBy?: string;
  /** Radio aria checked state */
  ariaChecked?: boolean;
  /** Radio aria invalid state */
  ariaInvalid?: boolean;
  /** Radio aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Radio style configuration interface
 */
export interface IRadioStyleConfig {
  /** Radio variant */
  variant?: RadioVariant;
  /** Radio size */
  size?: ComponentSize;
  /** Checked modifier */
  checked?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Error modifier */
  error?: boolean;
  /** Label position modifier */
  labelPosition?: 'left' | 'right';
  /** Show icon modifier */
  showIcon?: boolean;
}

/**
 * Radio component state interface
 */
export interface IRadioState {
  /** Whether radio is mounted */
  isMounted: boolean;
  /** Whether radio is focused */
  isFocused: boolean;
  /** Whether radio is pressed */
  isPressed: boolean;
  /** Internal checked state */
  internalChecked: boolean;
}

export default IRadioProps;
