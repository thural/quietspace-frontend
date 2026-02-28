import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Radio option interface
 */
export interface IRadioOption {
  /** Option value */
  value: string | number | boolean;
  /** Option label */
  label: string;
  /** Whether option is disabled */
  disabled?: boolean;
  /** Whether option is checked */
  checked?: boolean;
  /** Custom option data */
  data?: any;
  /** Option description */
  description?: string;
}

/**
 * Radio group validation rule interface
 */
export interface IRadioGroupValidationRule {
  /** Rule type */
  type: 'required' | 'custom';
  /** Custom validation function */
  validator?: (selectedValue: any) => string | null;
  /** Error message for this rule */
  message: string;
}

/**
 * Interface for RadioGroup component props
 */
export interface IRadioGroupProps {
  /** Selected value */
  value?: string | number | boolean;
  /** Available options */
  options: IRadioOption[];
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: string | number | boolean) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Group label */
  label?: string;
  /** Group description */
  description?: string;
  /** Whether group is disabled */
  disabled?: boolean;
  /** Whether group is required */
  required?: boolean;
  /** Whether group is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Whether radio buttons are arranged horizontally */
  horizontal?: boolean;
  /** Validation rules */
  validationRules?: IRadioGroupValidationRule[];
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Custom validation function */
  customValidator?: (selectedValue: any) => string | null;
  /** Radio button size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Group name */
  name?: string;
  /** Group ID */
  id?: string;
  /** Custom radio renderer */
  radioRenderer?: (option: IRadioOption, isChecked: boolean, onChange: (checked: boolean) => void) => ReactNode;
  /** Custom group renderer */
  groupRenderer?: (options: IRadioOption[], selectedValue: any, onChange: (value: any) => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for RadioGroup component state
 */
export interface IRadioGroupState {
  isFocused: boolean;
  isHovered: boolean;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * Radio group validation type
 */
export type RadioGroupValidationType = 'required' | 'custom';

/**
 * Radio group event types
 */
export type RadioGroupEventType = 'select' | 'validate' | 'focus' | 'blur';

/**
 * Radio group event data
 */
export interface IRadioGroupEvent {
  type: RadioGroupEventType;
  value?: string | number | boolean;
  option?: IRadioOption;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Radio group configuration
 */
export interface IRadioGroupConfig {
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Validation debounce time in milliseconds */
  debounceTime?: number;
}

/**
 * Radio group styling configuration
 */
export interface IRadioGroupStylingConfig {
  /** Custom radio size */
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
    selected?: string;
  };
}

/**
 * Radio group result
 */
export interface IRadioGroupResult {
  selectedValue: any;
  selectedOption: IRadioOption | null;
  totalCount: number;
  isValid: boolean;
  errors: string[];
}

/**
 * Radio group factory configuration
 */
export interface IRadioGroupFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default radio group configuration */
  defaultConfig?: IRadioGroupConfig;
  /** Default styling configuration */
  defaultStyling?: IRadioGroupStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
