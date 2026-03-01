/**
 * DateTimePicker Component Interface
 * 
 * Enterprise-grade interface for date time picker component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * DateTimePicker variant types
 */
export type DateTimePickerVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * DateTimePicker format types
 */
export type DateTimePickerFormat = 'MM/DD/YYYY HH:mm' | 'DD/MM/YYYY HH:mm' | 'YYYY-MM-DD HH:mm' | 'MM-DD-YYYY HH:mm' | 'DD-MM-YYYY HH:mm' | 'custom';

/**
 * DateTimePicker selection types
 */
export type DateTimePickerSelection = 'single' | 'range';

/**
 * DateTimePicker component props interface
 */
export interface IDateTimePickerProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** DateTimePicker variant for visual styling */
  variant?: DateTimePickerVariant;
  /** DateTimePicker size for responsive design */
  size?: ComponentSize;
  /** DateTimePicker selection type */
  selection?: DateTimePickerSelection;
  /** DateTimePicker format */
  format?: DateTimePickerFormat;
  /** DateTimePicker is bordered */
  bordered?: boolean;
  /** DateTimePicker is disabled */
  disabled?: boolean;
  /** DateTimePicker is readonly */
  readonly?: boolean;
  /** DateTimePicker is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show clear button */
  showClear?: boolean;
  /** Show today button */
  showToday?: boolean;
  /** Show now button */
  showNow?: boolean;
  /** Show calendar icon */
  showIcon?: boolean;
  /** Show time picker */
  showTime?: boolean;
  /** Show seconds */
  showSeconds?: boolean;
  /** Show period */
  showPeriod?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Current date time */
  value?: Date | [Date, Date] | null;
  /** Default date time */
  defaultValue?: Date | [Date, Date] | null;
  /** Min date time */
  minDateTime?: Date;
  /** Max date time */
  maxDateTime?: Date;
  /** Disabled dates */
  disabledDates?: Date[];
  /** Time step in minutes */
  timeStep?: number;
  /** Custom format function */
  formatFunction?: (dateTime: Date | [Date, Date] | null) => string;
  /** Custom parse function */
  parseFunction?: (value: string) => Date | [Date, Date] | null;
  /** DateTimePicker onChange handler */
  onChange?: (dateTime: Date | [Date, Date] | null) => void;
  /** DateTimePicker onClear handler */
  onClear?: () => void;
  /** DateTimePicker onOpen handler */
  onOpen?: () => void;
  /** DateTimePicker onClose handler */
  onClose?: () => void;
  /** DateTimePicker onFocus handler */
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** DateTimePicker onBlur handler */
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input render */
  inputRender?: (props: IDateTimePickerInputProps) => ReactNode;
  /** Calendar render */
  calendarRender?: (props: IDateTimePickerCalendarProps) => ReactNode;
  /** Time render */
  timeRender?: (props: IDateTimePickerTimeProps) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom date time picker ID */
  id?: string;
  /** DateTimePicker aria label for accessibility */
  ariaLabel?: string;
  /** DateTimePicker aria described by */
  ariaDescribedBy?: string;
  /** DateTimePicker aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * DateTimePicker input props interface
 */
export interface IDateTimePickerInputProps {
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
 * DateTimePicker calendar props interface
 */
export interface IDateTimePickerCalendarProps {
  /** Current date time */
  value: Date | [Date, Date] | null;
  /** Selection type */
  selection: DateTimePickerSelection;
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
 * DateTimePicker time props interface
 */
export interface IDateTimePickerTimeProps {
  /** Current date time */
  value: Date | [Date, Date] | null;
  /** Show seconds */
  showSeconds?: boolean;
  /** Show period */
  showPeriod?: boolean;
  /** Min time */
  minTime?: Date;
  /** Max time */
  maxTime?: Date;
  /** Time step */
  step?: number;
  /** Time onChange handler */
  onChange: (time: Date | [Date, Date] | null) => void;
  /** Time onClose handler */
  onClose: () => void;
  /** Show now button */
  showNow?: boolean;
  /** Time className */
  className?: string;
}

/**
 * DateTimePicker style configuration interface
 */
export interface IDateTimePickerStyleConfig {
  /** DateTimePicker variant */
  variant?: DateTimePickerVariant;
  /** DateTimePicker size */
  size?: ComponentSize;
  /** DateTimePicker selection */
  selection?: DateTimePickerSelection;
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
  /** Show now modifier */
  showNow?: boolean;
  /** Show time modifier */
  showTime?: boolean;
  /** Show seconds modifier */
  showSeconds?: boolean;
  /** Show period modifier */
  showPeriod?: boolean;
  /** Show icon modifier */
  showIcon?: boolean;
  /** Is open modifier */
  isOpen?: boolean;
}

/**
 * DateTimePicker component state interface
 */
export interface IDateTimePickerState {
  /** Whether date time picker is mounted */
  isMounted: boolean;
  /** Current value */
  value: Date | [Date, Date] | null;
  /** Input text value */
  inputValue: string;
  /** Is dropdown open */
  isOpen: boolean;
  /** Is focused */
  isFocused: boolean;
  /** Is loading */
  loading: boolean;
  /** Active tab */
  activeTab: 'date' | 'time';
}

export default IDateTimePickerProps;
