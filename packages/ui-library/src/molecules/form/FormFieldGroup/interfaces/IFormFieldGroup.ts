import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Interface for FormFieldGroup component props
 */
export interface IFormFieldGroupProps {
  /** Form field label */
  label?: string;
  /** Form field description or help text */
  description?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Whether the field is disabled */
  disabled?: boolean;
  /** Whether the field has an error */
  error?: string;
  /** Whether to show the error state */
  showError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Field content (input, select, etc.) */
  children: ReactNode;
  /** Field size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Field layout variant */
  layout?: 'vertical' | 'horizontal' | 'inline';
  /** Custom label component */
  labelComponent?: ReactNode;
  /** Custom error component */
  errorComponent?: ReactNode;
  /** Custom description component */
  descriptionComponent?: ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
  /** Field ID for label association */
  fieldId?: string;
}

/**
 * Interface for FormFieldGroup component state
 */
export interface IFormFieldGroupState {
  isFocused: boolean;
  isHovered: boolean;
}

/**
 * Form field group layout variant
 */
export type FormFieldGroupLayout = 'vertical' | 'horizontal' | 'inline';

/**
 * Form field group size variant
 */
export type FormFieldGroupSize = 'sm' | 'md' | 'lg';

/**
 * Form field group event types
 */
export type FormFieldGroupEventType = 'focus' | 'blur' | 'hover' | 'change' | 'error' | 'validation';

/**
 * Form field group event data
 */
export interface IFormFieldGroupEvent {
  type: FormFieldGroupEventType;
  fieldId?: string;
  value?: any;
  isValid?: boolean;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Form field group validation configuration
 */
export interface IFormFieldGroupValidationConfig {
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Custom validation function */
  customValidator?: (value: any) => Promise<string | null>;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Error message for required field */
  requiredErrorMessage?: string;
}

/**
 * Form field group accessibility configuration
 */
export interface IFormFieldGroupAccessibilityConfig {
  /** Custom aria-label formatter */
  ariaLabelFormatter?: (props: IFormFieldGroupProps) => string;
  /** Whether to announce validation errors */
  announceValidationErrors?: boolean;
  /** Custom screen reader announcements */
  screenReaderAnnouncements?: {
    fieldFocused?: string;
    fieldBlurred?: string;
    validationError?: string;
    fieldRequired?: string;
  };
}

/**
 * Form field group styling configuration
 */
export interface IFormFieldGroupStylingConfig {
  /** Custom field size */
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
    label?: string;
    description?: string;
  };
}

/**
 * Form field group validation result
 */
export interface IFormFieldGroupValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Form field group factory configuration
 */
export interface IFormFieldGroupFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default accessibility configuration */
  defaultAccessibility?: IFormFieldGroupAccessibilityConfig;
  /** Default styling configuration */
  defaultStyling?: IFormFieldGroupStylingConfig;
  /** Default validation configuration */
  defaultValidation?: IFormFieldGroupValidationConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
