import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule type */
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  /** Rule value (for minLength, maxLength, pattern) */
  value?: any;
  /** Custom validation function */
  validator?: (value: string) => Promise<string | null> | string | null;
  /** Error message for this rule */
  message: string;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
}

/**
 * Interface for InputWithValidation component props
 */
export interface IInputWithValidationProps {
  /** Input value */
  value?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: string, isValid: boolean) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Input placeholder */
  placeholder?: string;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is required */
  required?: boolean;
  /** Whether input is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  /** Input size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Input name */
  name?: string;
  /** Input ID */
  id?: string;
  /** Maximum length */
  maxLength?: number;
  /** Minimum length */
  minLength?: number;
  /** Validation rules */
  validationRules?: IValidationRule[];
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Custom validation function */
  customValidator?: (value: string) => Promise<string | null> | string | null;
  /** Whether to show loading state */
  loading?: boolean;
  /** Loading indicator component */
  loadingIndicator?: ReactNode;
  /** Custom input component */
  customInput?: ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for InputWithValidation component state
 */
export interface IInputWithValidationState {
  isFocused: boolean;
  isHovered: boolean;
  isValidating: boolean;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * Input validation rule type
 */
export type ValidationRuleType = 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';

/**
 * Input validation trigger type
 */
export type ValidationTrigger = 'change' | 'blur' | 'mount';

/**
 * Input validation event types
 */
export type InputValidationEventType = 'validate' | 'error' | 'success' | 'focus' | 'blur' | 'change';

/**
 * Input validation event data
 */
export interface IInputValidationEvent {
  type: InputValidationEventType;
  value?: string;
  isValid?: boolean;
  error?: string;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Input validation configuration
 */
export interface IInputValidationConfig {
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Validation debounce time in milliseconds */
  debounceTime?: number;
  /** Whether to show loading state during validation */
  showLoadingIndicator?: boolean;
}

/**
 * Input validation styling configuration
 */
export interface IInputValidationStylingConfig {
  /** Custom input size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Custom border radius */
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  /** Custom border width */
  borderWidth?: 'none' | 'thin' | 'medium' | 'thick';
  /** Custom colors for different states */
  colors?: {
    background?: string;
    text?: string;
    border?: string;
    focus?: string;
    hover?: string;
    error?: string;
    disabled?: string;
  };
}

/**
 * Input validation result
 */
export interface IInputValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Input validation factory configuration
 */
export interface IInputValidationFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default validation configuration */
  defaultValidation?: IInputValidationConfig;
  /** Default styling configuration */
  defaultStyling?: IInputValidationStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
