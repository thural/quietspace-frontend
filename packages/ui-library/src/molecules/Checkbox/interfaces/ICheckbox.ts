/**
 * Checkbox Component Interface
 * 
 * Enterprise-grade interface for checkbox component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Checkbox variant types
 */
export type CheckboxVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';

/**
 * Checkbox component props interface
 */
export interface ICheckboxProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Checkbox checked state */
  checked?: boolean;
  /** Checkbox default checked state */
  defaultChecked?: boolean;
  /** Checkbox indeterminate state */
  indeterminate?: boolean;
  /** Checkbox variant for visual styling */
  variant?: CheckboxVariant;
  /** Checkbox size for responsive design */
  size?: ComponentSize;
  /** Checkbox is disabled */
  disabled?: boolean;
  /** Checkbox is loading */
  loading?: boolean;
  /** Checkbox is read-only */
  readOnly?: boolean;
  /** Checkbox label */
  label?: ReactNode;
  /** Checkbox label position */
  labelPosition?: 'left' | 'right';
  /** Checkbox description */
  description?: ReactNode;
  /** Checkbox helper text */
  helperText?: ReactNode;
  /** Checkbox error message */
  error?: string;
  /** Show checkbox error state */
  showError?: boolean;
  /** Custom checked icon */
  checkedIcon?: ReactNode;
  /** Custom unchecked icon */
  uncheckedIcon?: ReactNode;
  /** Custom indeterminate icon */
  indeterminateIcon?: ReactNode;
  /** Show icons */
  showIcon?: boolean;
  /** Checkbox change handler */
  onChange?: (checked: boolean, indeterminate: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Checkbox click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Checkbox blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Checkbox focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Checkbox keydown handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  /** Checkbox name attribute */
  name?: string;
  /** Checkbox value attribute */
  value?: string;
  /** Checkbox form attribute */
  form?: string;
  /** Checkbox required attribute */
  required?: boolean;
  /** Checkbox auto-focus */
  autoFocus?: boolean;
  /** Checkbox tab index */
  tabIndex?: number;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom checkbox ID */
  id?: string;
  /** Checkbox aria label for accessibility */
  ariaLabel?: string;
  /** Checkbox aria described by */
  ariaDescribedBy?: string;
  /** Checkbox aria checked state */
  ariaChecked?: boolean | 'mixed';
  /** Checkbox aria invalid state */
  ariaInvalid?: boolean;
  /** Checkbox aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Checkbox style configuration interface
 */
export interface ICheckboxStyleConfig {
  /** Checkbox variant */
  variant?: CheckboxVariant;
  /** Checkbox size */
  size?: ComponentSize;
  /** Checked modifier */
  checked?: boolean;
  /** Indeterminate modifier */
  indeterminate?: boolean;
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
 * Checkbox component state interface
 */
export interface ICheckboxState {
  /** Whether checkbox is mounted */
  isMounted: boolean;
  /** Whether checkbox is focused */
  isFocused: boolean;
  /** Whether checkbox is pressed */
  isPressed: boolean;
  /** Internal checked state */
  internalChecked: boolean;
  /** Internal indeterminate state */
  internalIndeterminate: boolean;
}

export default ICheckboxProps;
