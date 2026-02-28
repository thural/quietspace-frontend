import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Checkbox option interface
 */
export interface ICheckboxOption {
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
 * Checkbox group validation rule interface
 */
export interface ICheckboxGroupValidationRule {
  /** Rule type */
  type: 'required' | 'minSelected' | 'maxSelected' | 'custom';
  /** Rule value (for minSelected, maxSelected) */
  value?: number;
  /** Custom validation function */
  validator?: (selectedValues: any[]) => string | null;
  /** Error message for this rule */
  message: string;
}

/**
 * Interface for CheckboxGroup component props
 */
export interface ICheckboxGroupProps {
  /** Selected value(s) */
  value?: string | number | boolean | string[] | number[] | boolean[];
  /** Available options */
  options: ICheckboxOption[];
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: string | number | boolean | string[] | number[] | boolean[]) => void;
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
  /** Whether checkboxes are arranged horizontally */
  horizontal?: boolean;
  /** Whether to support multiple selection */
  multiple?: boolean;
  /** Whether to show select all checkbox */
  selectAll?: boolean;
  /** Select all checkbox label */
  selectAllLabel?: string;
  /** Maximum number of selected items */
  maxSelected?: number;
  /** Minimum number of selected items */
  minSelected?: number;
  /** Validation rules */
  validationRules?: ICheckboxGroupValidationRule[];
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Custom validation function */
  customValidator?: (selectedValues: any[]) => string | null;
  /** Checkbox size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Group name */
  name?: string;
  /** Group ID */
  id?: string;
  /** Custom checkbox renderer */
  checkboxRenderer?: (option: ICheckboxOption, isChecked: boolean, onChange: (checked: boolean) => void) => ReactNode;
  /** Custom group renderer */
  groupRenderer?: (options: ICheckboxOption[], selectedValues: any[], onChange: (values: any[]) => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for CheckboxGroup component state
 */
export interface ICheckboxGroupState {
  isFocused: boolean;
  isHovered: boolean;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * Checkbox group validation type
 */
export type CheckboxGroupValidationType = 'required' | 'minSelected' | 'maxSelected' | 'custom';

/**
 * Checkbox group event types
 */
export type CheckboxGroupEventType = 'select' | 'deselect' | 'selectAll' | 'deselectAll' | 'validate' | 'focus' | 'blur';

/**
 * Checkbox group event data
 */
export interface ICheckboxGroupEvent {
  type: CheckboxGroupEventType;
  value?: string | number | boolean | string[] | number[] | boolean[];
  option?: ICheckboxOption;
  options?: ICheckboxOption[];
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Checkbox group configuration
 */
export interface ICheckboxGroupConfig {
  /** Whether to enable multiple selection */
  multiple?: boolean;
  /** Whether to show select all checkbox */
  selectAll?: boolean;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Validation debounce time in milliseconds */
  debounceTime?: number;
}

/**
 * Checkbox group styling configuration
 */
export interface ICheckboxGroupStylingConfig {
  /** Custom checkbox size */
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
 * Checkbox group result
 */
export interface ICheckboxGroupResult {
  selectedValues: any[];
  selectedOptions: ICheckboxOption[];
  totalCount: number;
  selectedCount: number;
  isValid: boolean;
  errors: string[];
}

/**
 * Checkbox group factory configuration
 */
export interface ICheckboxGroupFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default checkbox group configuration */
  defaultConfig?: ICheckboxGroupConfig;
  /** Default styling configuration */
  defaultStyling?: ICheckboxGroupStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
