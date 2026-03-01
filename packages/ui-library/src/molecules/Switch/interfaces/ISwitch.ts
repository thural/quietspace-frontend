/**
 * Switch Component Interface
 * 
 * Enterprise-grade interface for switch component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Switch variant types
 */
export type SwitchVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';

/**
 * Switch component props interface
 */
export interface ISwitchProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Switch checked state */
  checked?: boolean;
  /** Switch default checked state */
  defaultChecked?: boolean;
  /** Switch variant for visual styling */
  variant?: SwitchVariant;
  /** Switch size for responsive design */
  size?: ComponentSize;
  /** Switch is disabled */
  disabled?: boolean;
  /** Switch is loading */
  loading?: boolean;
  /** Switch is read-only */
  readOnly?: boolean;
  /** Switch label */
  label?: ReactNode;
  /** Switch label position */
  labelPosition?: 'left' | 'right';
  /** Switch description */
  description?: ReactNode;
  /** Switch checked text */
  checkedText?: string;
  /** Switch unchecked text */
  uncheckedText?: string;
  /** Show checked/unchecked text */
  showText?: boolean;
  /** Custom checked icon */
  checkedIcon?: ReactNode;
  /** Custom unchecked icon */
  uncheckedIcon?: ReactNode;
  /** Show icons */
  showIcon?: boolean;
  /** Switch change handler */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Switch click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Switch blur handler */
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Switch focus handler */
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  /** Switch keydown handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  /** Switch name attribute */
  name?: string;
  /** Switch value attribute */
  value?: string;
  /** Switch form attribute */
  form?: string;
  /** Switch required attribute */
  required?: boolean;
  /** Switch auto-focus */
  autoFocus?: boolean;
  /** Switch tab index */
  tabIndex?: number;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom switch ID */
  id?: string;
  /** Switch aria label for accessibility */
  ariaLabel?: string;
  /** Switch aria described by */
  ariaDescribedBy?: string;
  /** Switch aria checked state */
  ariaChecked?: boolean;
  /** Switch aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Switch style configuration interface
 */
export interface ISwitchStyleConfig {
  /** Switch variant */
  variant?: SwitchVariant;
  /** Switch size */
  size?: ComponentSize;
  /** Checked modifier */
  checked?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Label position modifier */
  labelPosition?: 'left' | 'right';
  /** Show text modifier */
  showText?: boolean;
  /** Show icon modifier */
  showIcon?: boolean;
}

/**
 * Switch component state interface
 */
export interface ISwitchState {
  /** Whether switch is mounted */
  isMounted: boolean;
  /** Whether switch is focused */
  isFocused: boolean;
  /** Whether switch is pressed */
  isPressed: boolean;
  /** Internal checked state */
  internalChecked: boolean;
}

export default ISwitchProps;
