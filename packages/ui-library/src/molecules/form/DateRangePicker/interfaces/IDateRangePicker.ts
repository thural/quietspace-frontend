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
 * Date range preset interface
 */
export interface IDateRangePreset {
  /** Preset identifier */
  id: string;
  /** Preset label */
  label: string;
  /** Preset date range */
  range: IDateRange;
  /** Whether preset is disabled */
  disabled?: boolean;
}

/**
 * Interface for DateRangePicker component props
 */
export interface IDateRangePickerProps {
  /** Selected date range */
  value?: IDateRange;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (range: IDateRange) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Start date placeholder */
  startDatePlaceholder?: string;
  /** End date placeholder */
  endDatePlaceholder?: string;
  /** Whether date range picker is disabled */
  disabled?: boolean;
  /** Whether date range picker is required */
  required?: boolean;
  /** Whether date range picker is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show presets */
  showPresets?: boolean;
  /** Available date range presets */
  presets?: IDateRangePreset[];
  /** Whether to allow same day selection */
  allowSameDay?: boolean;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Date format */
  dateFormat?: string;
  /** Custom date formatter */
  dateFormatter?: (date: Date) => string;
  /** Custom range formatter */
  rangeFormatter?: (range: IDateRange) => string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Component name */
  name?: string;
  /** Component ID */
  id?: string;
  /** Custom start date input renderer */
  startDateRenderer?: (props: any) => ReactNode;
  /** Custom end date input renderer */
  endDateRenderer?: (props: any) => ReactNode;
  /** Custom calendar renderer */
  calendarRenderer?: (props: any) => ReactNode;
  /** Custom header renderer */
  headerRenderer?: (props: any) => ReactNode;
  /** Custom preset renderer */
  presetRenderer?: (presets: IDateRangePreset[], onSelect: (preset: IDateRangePreset) => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for DateRangePicker component state
 */
export interface IDateRangePickerState {
  isOpen: boolean;
  isFocused: boolean;
  isHovered: boolean;
  activeInput: 'start' | 'end' | null;
  selectedRange: IDateRange;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * Date range picker validation type
 */
export type DateRangePickerValidationType = 'required' | 'range' | 'minDate' | 'maxDate' | 'custom';

/**
 * Date range picker event types
 */
export type DateRangePickerEventType = 'select' | 'clear' | 'focus' | 'blur' | 'presetSelect';

/**
 * Date range picker event data
 */
export interface IDateRangePickerEvent {
  type: DateRangePickerEventType;
  range?: IDateRange;
  preset?: IDateRangePreset;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Date range picker configuration
 */
export interface IDateRangePickerConfig {
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show presets */
  showPresets?: boolean;
  /** Whether to allow same day selection */
  allowSameDay?: boolean;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Validation debounce time in milliseconds */
  debounceTime?: number;
}

/**
 * Date range picker styling configuration
 */
export interface IDateRangePickerStylingConfig {
  /** Custom date range picker size */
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
 * Date range picker result
 */
export interface IDateRangePickerResult {
  range: IDateRange;
  isValid: boolean;
  errors: string[];
  duration?: number; // Duration in days
}

/**
 * Date range picker factory configuration
 */
export interface IDateRangePickerFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default date range picker configuration */
  defaultConfig?: IDateRangePickerConfig;
  /** Default styling configuration */
  defaultStyling?: IDateRangePickerStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
