/**
 * TimePicker Component Interface
 * 
 * Enterprise-grade interface for time picker component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * TimePicker variant types
 */
export type TimePickerVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * TimePicker format types
 */
export type TimePickerFormat = '12-hour' | '24-hour' | 'custom';

/**
 * TimePicker period types
 */
export type TimePickerPeriod = 'AM' | 'PM';

/**
 * TimePicker component props interface
 */
export interface ITimePickerProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** TimePicker variant for visual styling */
  variant?: TimePickerVariant;
  /** TimePicker size for responsive design */
  size?: ComponentSize;
  /** TimePicker format */
  format?: TimePickerFormat;
  /** TimePicker is bordered */
  bordered?: boolean;
  /** TimePicker is disabled */
  disabled?: boolean;
  /** TimePicker is readonly */
  readonly?: boolean;
  /** TimePicker is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show clear button */
  showClear?: boolean;
  /** Show seconds */
  showSeconds?: boolean;
  /** Show period */
  showPeriod?: boolean;
  /** Show clock icon */
  showIcon?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Current time */
  value?: Date | null;
  /** Default time */
  defaultValue?: Date | null;
  /** Min time */
  minTime?: Date;
  /** Max time */
  maxTime?: Date;
  /** Time step in minutes */
  step?: number;
  /** Custom format function */
  formatFunction?: (time: Date | null) => string;
  /** Custom parse function */
  parseFunction?: (value: string) => Date | null;
  /** TimePicker onChange handler */
  onChange?: (time: Date | null) => void;
  /** TimePicker onClear handler */
  onClear?: () => void;
  /** TimePicker onOpen handler */
  onOpen?: () => void;
  /** TimePicker onClose handler */
  onClose?: () => void;
  /** TimePicker onFocus handler */
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** TimePicker onBlur handler */
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Input render */
  inputRender?: (props: ITimePickerInputProps) => ReactNode;
  /** Clock render */
  clockRender?: (props: ITimePickerClockProps) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom time picker ID */
  id?: string;
  /** TimePicker aria label for accessibility */
  ariaLabel?: string;
  /** TimePicker aria described by */
  ariaDescribedBy?: string;
  /** TimePicker aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * TimePicker input props interface
 */
export interface ITimePickerInputProps {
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
 * TimePicker clock props interface
 */
export interface ITimePickerClockProps {
  /** Current time */
  value: Date | null;
  /** Format */
  format: TimePickerFormat;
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
  /** Clock onChange handler */
  onChange: (time: Date | null) => void;
  /** Clock onClose handler */
  onClose: () => void;
  /** Clock className */
  className?: string;
}

/**
 * TimePicker style configuration interface
 */
export interface ITimePickerStyleConfig {
  /** TimePicker variant */
  variant?: TimePickerVariant;
  /** TimePicker size */
  size?: ComponentSize;
  /** TimePicker format */
  format?: TimePickerFormat;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show clear modifier */
  showClear?: boolean;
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
 * TimePicker component state interface
 */
export interface ITimePickerState {
  /** Whether time picker is mounted */
  isMounted: boolean;
  /** Current value */
  value: Date | null;
  /** Input text value */
  inputValue: string;
  /** Is clock open */
  isOpen: boolean;
  /** Is focused */
  isFocused: boolean;
  /** Is loading */
  loading: boolean;
  /** Current period */
  period: TimePickerPeriod;
}

export default ITimePickerProps;
