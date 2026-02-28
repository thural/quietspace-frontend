/**
 * Input Component Interfaces
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { ReactNode } from 'react';

/**
 * Input variant type
 */
export type InputVariant = 'default' | 'outlined' | 'filled' | 'underlined';

/**
 * Input type for HTML input element
 */
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

/**
 * Input component props interface
 */
export interface IInputProps {
  /** Theme tokens */
  theme?: ThemeTokens;

  /** Input type */
  type?: InputType;

  /** Input value */
  value?: string | number;

  /** Default value */
  defaultValue?: string | number;

  /** Placeholder text */
  placeholder?: string;

  /** Input name */
  name?: string;

  /** Input ID */
  id?: string;

  /** Whether input is required */
  required?: boolean;

  /** Whether input is read-only */
  readOnly?: boolean;

  /** Maximum length */
  maxLength?: number;

  /** Minimum length */
  minLength?: number;

  /** Validation pattern */
  pattern?: string;

  /** Autocomplete attribute */
  autoComplete?: string;

  /** Whether to auto-focus */
  autoFocus?: boolean;

  /** Whether input is disabled */
  disabled?: boolean;

  /** Whether input has error */
  error?: boolean;

  /** Error message text */
  errorText?: string;

  /** Helper text */
  helperText?: string;

  /** Label text */
  label?: string;

  /** Input variant */
  variant?: InputVariant;

  /** Input size */
  size?: ComponentSize;

  /** Whether input is full width */
  fullWidth?: boolean;

  /** Additional className */
  className?: string;

  /** Test ID */
  testId?: string;

  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;

  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /** Click handler */
  onClick?: (event: React.MouseEvent<Element, MouseEvent>) => void;

  /** Key down handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;

  /** Start adornment */
  startAdornment?: ReactNode;

  /** End adornment */
  endAdornment?: ReactNode;

  /** Whether input is in loading state */
  loading?: boolean;

  /** Mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLInputElement>) => void;

  /** Mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLInputElement>) => void;

  /** Additional input props */
  inputProps?: Record<string, any>;
}

/**
 * Input component state interface
 */
export interface IInputState {
  /** Whether input is focused */
  isFocused?: boolean;

  /** Whether input has error */
  hasError?: boolean;

  /** Error details if any */
  error?: Error | null;

  /** Whether component is mounted (required for BaseClassComponent) */
  mounted: boolean;
}
