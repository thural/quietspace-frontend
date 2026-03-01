/**
 * Input Box Component Interface
 * 
 * Enterprise-grade interface for input box display component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Input validation rule interface
 */
export interface ValidationRule {
  /** Validation function */
  validate: (value: string) => boolean | string;
  /** Error message */
  message: string;
  /** Rule type */
  type?: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
}

/**
 * Input box component props interface
 */
export interface IInputBoxProps {
  /** Input value */
  value?: string;
  /** Input placeholder */
  placeholder?: string;
  /** Input label */
  label?: string;
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Component size for responsive design */
  size?: ComponentSize;
  /** Input variant for visual styling */
  variant?: 'default' | 'filled' | 'outlined' | 'underlined';
  /** Input state */
  state?: 'default' | 'success' | 'warning' | 'error';
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is readonly */
  readonly?: boolean;
  /** Whether input is required */
  required?: boolean;
  /** Whether input has error */
  hasError?: boolean;
  /** Error message */
  errorMessage?: string;
  /** Helper text */
  helperText?: string;
  /** Maximum length */
  maxLength?: number;
  /** Minimum length */
  minLength?: number;
  /** Input pattern */
  pattern?: string;
  /** Validation rules */
  validationRules?: ValidationRule[];
  /** Show character count */
  showCharCount?: boolean;
  /** Show clear button */
  showClearButton?: boolean;
  /** Show password toggle */
  showPasswordToggle?: boolean;
  /** Left icon */
  leftIcon?: ReactNode;
  /** Right icon */
  rightIcon?: ReactNode;
  /** Left section content */
  leftSection?: ReactNode;
  /** Right section content */
  rightSection?: ReactNode;
  /** Input width */
  width?: string | number;
  /** Input height */
  height?: string | number;
  /** Auto focus */
  autoFocus?: boolean;
  /** Auto complete */
  autoComplete?: string;
  /** Input mode */
  inputMode?: 'text' | 'numeric' | 'decimal' | 'tel' | 'search' | 'email' | 'url';
  /** Change handler */
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Key press handler */
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  /** Key down handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  /** Clear handler */
  onClear?: () => void;
  /** Validation handler */
  onValidation?: (isValid: boolean, errors: string[]) => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Input name */
  name?: string;
  /** Input id */
  id?: string;
}

/**
 * Input box style configuration interface
 */
export interface IInputBoxStyleConfig {
  /** Component size */
  size?: ComponentSize;
  /** Input variant */
  variant?: 'default' | 'filled' | 'outlined' | 'underlined';
  /** Input state */
  state?: 'default' | 'success' | 'warning' | 'error';
  /** Disabled state modifier */
  disabled?: boolean;
  /** Readonly state modifier */
  readonly?: boolean;
  /** Has error modifier */
  hasError?: boolean;
  /** Focused state modifier */
  isFocused?: boolean;
  /** Has value modifier */
  hasValue?: boolean;
  /** Show left section modifier */
  showLeftSection?: boolean;
  /** Show right section modifier */
  showRightSection?: boolean;
  /** Show clear button modifier */
  showClearButton?: boolean;
  /** Show password toggle modifier */
  showPasswordToggle?: boolean;
}

/**
 * Input box component state interface
 */
export interface IInputBoxState {
  /** Current input value */
  value: string;
  /** Whether input is focused */
  isFocused: boolean;
  /** Whether password is visible */
  showPassword: boolean;
  /** Validation errors */
  errors: string[];
  /** Whether input has been touched */
  isTouched: boolean;
  /** Whether input is valid */
  isValid: boolean;
}

export default IInputBoxProps;
