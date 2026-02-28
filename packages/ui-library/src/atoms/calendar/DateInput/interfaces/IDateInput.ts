import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Interface for DateInput component props
 */
export interface IDateInputProps {
  /** The current selected date */
  value?: Date | null;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler for date selection */
  onChange?: (date: Date | null) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Click handler for picker trigger */
  onPickerClick?: () => void;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Whether the input is required */
  required?: boolean;
  /** Whether the input is in error state */
  hasError?: boolean;
  /** Error message to display */
  errorMessage?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Custom date formatter for display */
  dateFormatter?: (date: Date) => string;
  /** Custom date parser for input */
  dateParser?: (input: string) => Date | null;
  /** Minimum date that can be selected */
  minDate?: Date;
  /** Maximum date that can be selected */
  maxDate?: Date;
  /** Whether to show the picker trigger button */
  showPickerTrigger?: boolean;
  /** Custom picker trigger icon */
  pickerIcon?: ReactNode;
  /** Input size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Whether the input is read-only */
  readOnly?: boolean;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom input ID */
  inputId?: string;
}

/**
 * Interface for DateInput component state
 */
export interface IDateInputState {
  isFocused: boolean;
  isHovered: boolean;
  inputValue: string;
  isValid: boolean;
  showPicker: boolean;
}

/**
 * Date input validation result
 */
export interface IDateInputValidationResult {
  isValid: boolean;
  date?: Date | null;
  error?: string;
}

/**
 * Date input format configuration
 */
export interface IDateInputFormatConfig {
  /** Date format pattern */
  format?: 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD' | 'custom';
  /** Custom format function */
  customFormatter?: (date: Date) => string;
  /** Custom parse function */
  customParser?: (input: string) => Date | null;
  /** Date separator */
  separator?: '/' | '-' | '.';
}

/**
 * Date input accessibility configuration
 */
export interface IDateInputAccessibilityConfig {
  /** Custom aria-label formatter */
  ariaLabelFormatter?: (props: IDateInputProps) => string;
  /** Whether to announce validation errors */
  announceValidationErrors?: boolean;
  /** Custom screen reader announcements */
  screenReaderAnnouncements?: {
    dateSelected?: string;
    dateCleared?: string;
    validationError?: string;
    pickerOpened?: string;
    pickerClosed?: string;
  };
}

/**
 * Date input styling configuration
 */
export interface IDateInputStylingConfig {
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
    placeholder?: string;
  };
}

/**
 * Date input picker configuration
 */
export interface IDateInputPickerConfig {
  /** Whether to show picker trigger */
  showTrigger?: boolean;
  /** Custom picker trigger icon */
  triggerIcon?: ReactNode;
  /** Picker trigger position */
  triggerPosition?: 'left' | 'right';
  /** Whether to open picker on focus */
  openOnFocus?: boolean;
  /** Whether to close picker on selection */
  closeOnSelection?: boolean;
}

/**
 * Date input validation configuration
 */
export interface IDateInputValidationConfig {
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Custom validation function */
  customValidator?: (date: Date) => IDateInputValidationResult;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Error message for invalid format */
  invalidFormatMessage?: string;
  /** Error message for out of range */
  outOfRangeMessage?: string;
}

/**
 * Date input event types
 */
export type DateInputEventType = 'change' | 'focus' | 'blur' | 'picker-click' | 'validation' | 'key-down';

/**
 * Date input event data
 */
export interface IDateInputEvent {
  type: DateInputEventType;
  date?: Date | null;
  isValid?: boolean;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Date input factory configuration
 */
export interface IDateInputFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default format configuration */
  defaultFormat?: IDateInputFormatConfig;
  /** Default accessibility configuration */
  defaultAccessibility?: IDateInputAccessibilityConfig;
  /** Default styling configuration */
  defaultStyling?: IDateInputStylingConfig;
  /** Default picker configuration */
  defaultPicker?: IDateInputPickerConfig;
  /** Default validation configuration */
  defaultValidation?: IDateInputValidationConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
