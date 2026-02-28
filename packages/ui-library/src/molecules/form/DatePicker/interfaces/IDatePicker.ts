import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Date range interface
 */
export interface IDateRange {
  /** Start date */
  startDate?: Date | null;
  /** End date */
  endDate?: Date | null;
}

/**
 * Date picker mode
 */
export type DatePickerMode = 'single' | 'range' | 'multiple';

/**
 * Interface for DatePicker component props
 */
export interface IDatePickerProps {
  /** Selected date(s) */
  value?: Date | Date[] | IDateRange;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: Date | Date[] | IDateRange) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Date picker mode */
  mode?: DatePickerMode;
  /** Date placeholder */
  placeholder?: string;
  /** Whether date picker is disabled */
  disabled?: boolean;
  /** Whether date picker is required */
  required?: boolean;
  /** Whether date picker is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Whether to allow same day selection in range mode */
  allowSameDay?: boolean;
  /** Date format */
  dateFormat?: string;
  /** Custom date formatter */
  dateFormatter?: (date: Date) => string;
  /** Custom range formatter */
  rangeFormatter?: (range: IDateRange) => string;
  /** Maximum number of selected dates in multiple mode */
  maxSelected?: number;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Component name */
  name?: string;
  /** Component ID */
  id?: string;
  /** Custom date input renderer */
  dateRenderer?: (props: any) => ReactNode;
  /** Custom calendar renderer */
  calendarRenderer?: (props: any) => ReactNode;
  /** Custom header renderer */
  headerRenderer?: (props: any) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for DatePicker component state
 */
export interface IDatePickerState {
  isOpen: boolean;
  isFocused: boolean;
  isHovered: boolean;
  selectedValue: Date | Date[] | IDateRange;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * Date picker validation type
 */
export type DatePickerValidationType = 'required' | 'minDate' | 'maxDate' | 'range' | 'custom';

/**
 * Date picker event types
 */
export type DatePickerEventType = 'select' | 'change' | 'focus' | 'blur' | 'clear';

/**
 * Date picker event data
 */
export interface IDatePickerEvent {
  type: DatePickerEventType;
  value?: Date | Date[] | IDateRange;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Date picker configuration
 */
export interface IDatePickerConfig {
  /** Date picker mode */
  mode?: DatePickerMode;
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Whether to allow same day selection in range mode */
  allowSameDay?: boolean;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Validation debounce time in milliseconds */
  debounceTime?: number;
}

/**
 * Date picker styling configuration
 */
export interface IDatePickerStylingConfig {
  /** Custom date picker size */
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
 * Date picker result
 */
export interface IDatePickerResult {
  value: Date | Date[] | IDateRange;
  isValid: boolean;
  errors: string[];
  formattedValue?: string;
  selectedCount?: number;
}

/**
 * Date picker factory configuration
 */
export interface IDatePickerFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default date picker configuration */
  defaultConfig?: IDatePickerConfig;
  /** Default styling configuration */
  defaultStyling?: IDatePickerStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
