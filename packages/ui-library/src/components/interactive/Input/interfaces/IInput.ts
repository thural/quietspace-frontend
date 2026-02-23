/**
 * Input Component Interface
 * 
 * Defines the contract for the Input component with enterprise-grade
 * input functionality including validation states, sizing options, and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { IBaseComponentProps, IBaseComponentState } from '../../../base/BaseClassComponent';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Input size variants
 */
export type InputSize = 'sm' | 'md' | 'lg';

/**
 * Input variant types
 */
export type InputVariant = 'default' | 'outlined' | 'filled';

/**
 * Input component props interface
 */
export interface IInputProps extends Omit<IBaseComponentProps, 'onClick'> {
  /** Input type */
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'search';
  /** Input value */
  value?: string;
  /** Default value */
  defaultValue?: string;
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
  /** Helper text */
  helperText?: string;
  /** Label text */
  label?: string;
  /** Start adornment */
  startAdornment?: React.ReactNode;
  /** End adornment */
  endAdornment?: React.ReactNode;
  /** Input size */
  size?: InputSize;
  /** Input variant */
  variant?: InputVariant;
  /** Whether input is loading */
  loading?: boolean;
  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLInputElement>) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLInputElement>) => void;
  /** Mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLInputElement>) => void;
  /** Additional input props */
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  /** Theme object (required) */
  theme: ThemeTokens;
}

/**
 * Input component state interface
 */
export interface IInputState extends IBaseComponentState {
  // No additional state needed for this component
}
