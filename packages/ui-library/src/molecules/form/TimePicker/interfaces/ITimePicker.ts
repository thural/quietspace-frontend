import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Time value interface
 */
export interface ITimeValue {
  /** Hours (0-23) */
  hours: number;
  /** Minutes (0-59) */
  minutes: number;
  /** Seconds (0-59) */
  seconds: number;
  /** Period (AM/PM) */
  period?: 'AM' | 'PM';
}

/**
 * Time format type
 */
export type TimeFormat = '12h' | '24h';

/**
 * Interface for TimePicker component props
 */
export interface ITimePickerProps {
  /** Selected time value */
  value?: ITimeValue;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (time: ITimeValue) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Time format */
  format?: TimeFormat;
  /** Whether to show seconds */
  showSeconds?: boolean;
  /** Whether to show period (AM/PM) */
  showPeriod?: boolean;
  /** Time placeholder */
  placeholder?: string;
  /** Whether time picker is disabled */
  disabled?: boolean;
  /** Whether time picker is required */
  required?: boolean;
  /** Whether time picker is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Minimum time */
  minTime?: ITimeValue;
  /** Maximum time */
  maxTime?: ITimeValue;
  /** Time step in minutes */
  minuteStep?: number;
  /** Time step in seconds */
  secondStep?: number;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Component name */
  name?: string;
  /** Component ID */
  id?: string;
  /** Custom hour renderer */
  hourRenderer?: (hours: number[], selected: number, onChange: (hours: number) => void) => ReactNode;
  /** Custom minute renderer */
  minuteRenderer?: (minutes: number[], selected: number, onChange: (minutes: number) => void) => ReactNode;
  /** Custom second renderer */
  secondRenderer?: (seconds: number[], selected: number, onChange: (seconds: number) => void) => ReactNode;
  /** Custom period renderer */
  periodRenderer?: (periods: ('AM' | 'PM')[], selected: 'AM' | 'PM', onChange: (period: 'AM' | 'PM') => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for TimePicker component state
 */
export interface ITimePickerState {
  isFocused: boolean;
  isHovered: boolean;
  isOpen: boolean;
  activeSelector: 'hours' | 'minutes' | 'seconds' | 'period' | null;
  selectedTime: ITimeValue;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * Time picker validation type
 */
export type TimePickerValidationType = 'required' | 'minTime' | 'maxTime' | 'custom';

/**
 * Time picker event types
 */
export type TimePickerEventType = 'select' | 'change' | 'focus' | 'blur';

/**
 * Time picker event data
 */
export interface ITimePickerEvent {
  type: TimePickerEventType;
  time?: ITimeValue;
  timestamp: number;
  source: 'user' | 'programmatic';
}

/**
 * Time picker configuration
 */
export interface ITimePickerConfig {
  /** Time format */
  format?: TimeFormat;
  /** Whether to show seconds */
  showSeconds?: boolean;
  /** Whether to show period */
  showPeriod?: boolean;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Validation debounce time in milliseconds */
  debounceTime?: number;
}

/**
 * Time picker styling configuration
 */
export interface ITimePickerStylingConfig {
  /** Custom time picker size */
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
 * Time picker result
 */
export interface ITimePickerResult {
  time: ITimeValue;
  isValid: boolean;
  errors: string[];
  formattedTime?: string;
}

/**
 * Time picker factory configuration
 */
export interface ITimePickerFactoryConfig {
  /** Default theme tokens */
  defaultTheme?: ThemeTokens;
  /** Default time picker configuration */
  defaultConfig?: ITimePickerConfig;
  /** Default styling configuration */
  defaultStyling?: ITimePickerStylingConfig;
  /** Whether to enable debug mode */
  debugMode?: boolean;
}
