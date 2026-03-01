/**
 * DatePicker Component Interface
 * 
 * Enterprise-grade interface for date picker component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * DatePicker variant types
 */
export type DatePickerVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * DatePicker format types
 */
export type DatePickerFormat = 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD' | 'MM-DD-YYYY' | 'DD-MM-YYYY' | 'custom';

/**
 * DatePicker selection types
 */
export type DatePickerSelection = 'single' | 'range';

/**
 * DatePicker component props interface
 */
export interface IDatePickerProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** DatePicker variant for visual styling */
  variant?: DatePickerVariant;
  /** DatePicker size for responsive design */
  size?: ComponentSize;
  /** DatePicker selection type */
  selection?: DatePickerSelection;
  /** DatePicker format */
  format?: DatePickerFormat | string;
  /** DatePicker is bordered */
  bordered?: boolean;
  /** DatePicker is disabled */
  disabled?: boolean;
  /** DatePicker is readonly */
  readonly?: boolean;
  /** DatePicker is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show clear button */
  showClear?: boolean;
  /** Show today button */
  showToday?: boolean;
  /** Show time picker */
  showTime?: boolean;
  /** Show calendar icon */
  showIcon?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Current date */
  value?: Date | [Date, Date] | null;
  /** Default date */
  defaultValue?: Date | [Date, Date] | null;
  /** Min date */
  minDate?: Date;
  /** Max date */
  maxDate?: Date;
  /** Disabled dates */
  disabledDates?: Date[];
  /** Custom format function */
  formatFunction?: (date: Date | [Date, Date] | null) => string;
  /** Custom parse function */
  parseFunction?: (value: string) => Date | [Date, Date] | null;
  /** DatePicker onChange handler */
  onChange?: (date: Date | [Date, Date] | null) => void;
  /** DatePicker onClear handler */
  onClear?: () => void;
  /** DatePicker onOpen handler */
  onOpen?: () => void;
  /** DatePicker onClose handler */
  onClose?: () => void;
  /** DatePicker onFocus handler */
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** DatePicker onBlur handler */
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input render */
  inputRender?: (props: IDatePickerInputProps) => ReactNode;
  /** Calendar render */
  calendarRender?: (props: IDatePickerCalendarProps) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom date picker ID */
  id?: string;
  /** DatePicker aria label for accessibility */
  ariaLabel?: string;
  /** DatePicker aria described by */
  ariaDescribedBy?: string;
  /** DatePicker aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * DatePicker input props interface
 */
export interface IDatePickerInputProps {
  /** Input value */
  value: string;
  /** Input placeholder */
  placeholder?: string;
  /** Input is disabled */
  disabled?: boolean;
  /** Input is readonly */
  readonly?: boolean;
  /** Input onChange handler */
  onChange: (value: string) => void;
  /** Input onFocus handler */
  onFocus: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input onBlur handler */
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input clear handler */
  onClear: () => void;
  /** Show clear button */
  showClear?: boolean;
  /** Show icon */
  showIcon?: boolean;
  /** Input className */
  className?: string;
}

/**
 * DatePicker calendar props interface
 */
export interface IDatePickerCalendarProps {
  /** Current date */
  value: Date | [Date, Date] | null;
  /** Selection type */
  selection: DatePickerSelection;
  /** Min date */
  minDate?: Date;
  /** Max date */
  maxDate?: Date;
  /** Disabled dates */
  disabledDates?: Date[];
  /** Calendar onChange handler */
  onChange: (date: Date | [Date, Date] | null) => void;
  /** Calendar onClose handler */
  onClose: () => void;
  /** Show today button */
  showToday?: boolean;
  /** Calendar className */
  className?: string;
}

/**
 * DatePicker style configuration interface
 */
export interface IDatePickerStyleConfig {
  /** DatePicker variant */
  variant?: DatePickerVariant;
  /** DatePicker size */
  size?: ComponentSize;
  /** DatePicker selection */
  selection?: DatePickerSelection;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show clear modifier */
  showClear?: boolean;
  /** Show today modifier */
  showToday?: boolean;
  /** Show time modifier */
  showTime?: boolean;
  /** Show icon modifier */
  showIcon?: boolean;
  /** Is open modifier */
  isOpen?: boolean;
}

/**
 * DatePicker component state interface
 */
export interface IDatePickerState {
  /** Whether date picker is mounted */
  isMounted: boolean;
  /** Current value */
  value: Date | [Date, Date] | null;
  /** Input text value */
  inputValue: string;
  /** Is calendar open */
  isOpen: boolean;
  /** Is focused */
  isFocused: boolean;
  /** Is loading */
  loading: boolean;
}

export default IDatePickerProps;
