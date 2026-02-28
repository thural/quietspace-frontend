import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Date time value interface
 */
export interface IDateTimeValue {
  /** Date */
  date?: Date | null;
  /** Time */
  time?: {
    hours: number;
    minutes: number;
    seconds: number;
    period?: 'AM' | 'PM';
  };
}

/**
 * Timezone interface
 */
export interface ITimezone {
  /** Timezone identifier */
  id: string;
  /** Timezone name */
  name: string;
  /** Timezone offset */
  offset: string;
  /** Whether timezone is currently in daylight saving */
  isDST?: boolean;
}

/**
 * Interface for DateTimePicker component props
 */
export interface IDateTimePickerProps {
  /** Selected date time value */
  value?: IDateTimeValue;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (dateTime: IDateTimeValue) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Date placeholder */
  datePlaceholder?: string;
  /** Time placeholder */
  timePlaceholder?: string;
  /** Whether date time picker is disabled */
  disabled?: boolean;
  /** Whether date time picker is required */
  required?: boolean;
  /** Whether date time picker is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Minimum date time */
  minDateTime?: Date;
  /** Maximum date time */
  maxDateTime?: Date;
  /** Date format */
  dateFormat?: string;
  /** Time format */
  timeFormat?: '12h' | '24h';
  /** Whether to show seconds */
  showSeconds?: boolean;
  /** Whether to show period (AM/PM) */
  showPeriod?: boolean;
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show time picker */
  showTimePicker?: boolean;
  /** Available timezones */
  timezones?: ITimezone[];
  /** Selected timezone */
  timezone?: string;
  /** Timezone change handler */
  onTimezoneChange?: (timezone: string) => void;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Custom date formatter */
  dateFormatter?: (date: Date) => string;
  /** Custom time formatter */
  timeFormatter?: (time: any) => string;
  /** Custom date time formatter */
  dateTimeFormatter?: (dateTime: IDateTimeValue) => string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Component name */
  name?: string;
  /** Component ID */
  id?: string;
  /** Custom date input renderer */
  dateRenderer?: (props: any) => ReactNode;
  /** Custom time picker renderer */
  timeRenderer?: (props: any) => ReactNode;
  /** Custom timezone renderer */
  timezoneRenderer?: (timezones: ITimezone[], selected: string, onChange: (timezone: string) => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for DateTimePicker component state
 */
export interface IDateTimePickerState {
  isFocused: boolean;
  isHovered: boolean;
  selectedDateTime: IDateTimeValue;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * Date time picker validation type
 */
export type DateTimePickerValidationType = 'required' | 'minDateTime' | 'maxDateTime' | 'custom';

/**
 * Date time picker event types
 */
export type DateTimePickerEventType = 'select' | 'change' | 'focus' | 'blur' | 'timezoneChange' | 'clear';

/**
 * Date time picker event data
 */
export interface IDateTimePickerEvent {
  type: DateTimePickerEventType;
  dateTime?: IDateTimeValue;
  timezone?: string;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Date time picker configuration
 */
export interface IDateTimePickerConfig {
  /** Time format */
  timeFormat?: '12h' | '24h';
  /** Whether to show seconds */
  showSeconds?: boolean;
  /** Whether to show period */
  showPeriod?: boolean;
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show time picker */
  showTimePicker?: boolean;
  /** Whether to show timezone selector */
  showTimezone?: boolean;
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
 * Date time picker styling configuration
 */
export interface IDateTimePickerStylingConfig {
  /** Custom date time picker size */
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
 * Date time picker result
 */
export interface IDateTimePickerResult {
  dateTime: IDateTimeValue;
  isValid: boolean;
  errors: string[];
  formattedDateTime?: string;
  timezone?: string;
}

/**
 * Date time picker factory configuration
 */
export interface IDateTimePickerFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default date time picker configuration */
  defaultConfig?: IDateTimePickerConfig;
  /** Default styling configuration */
  defaultStyling?: IDateTimePickerStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
