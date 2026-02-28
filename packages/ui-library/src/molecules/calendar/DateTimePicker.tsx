/**
 * DateTimePicker Molecule - Date and time selection with timezone support
 *
 * Composes DateInput and time input with timezone selection
 * for comprehensive date/time picking functionality.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode, ChangeEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import DateInput from '../../atoms/calendar/DateInput';
import FormGroup from '../../atoms/form/FormGroup';
import FormError from '../../atoms/form/FormError';
import FormHelp from '../../atoms/form/FormHelp';

/**
 * Timezone interface
 */
export interface ITimezone {
  /** Timezone identifier */
  id: string;

  /** Display label */
  label: string;

  /** UTC offset in hours */
  offset: number;

  /** Whether timezone is currently selected */
  selected?: boolean;
}

/**
 * Date time picker props interface
 */
export interface IDateTimePickerProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Date input field ID */
  dateId: string;

  /** Time input field ID */
  timeId: string;

  /** Timezone select field ID */
  timezoneId?: string;

  /** Date label */
  dateLabel?: string;

  /** Time label */
  timeLabel?: string;

  /** Timezone label */
  timezoneLabel?: string;

  /** Date value */
  dateValue?: string;

  /** Time value */
  timeValue?: string;

  /** Timezone value */
  timezoneValue?: string;

  /** Default date value */
  defaultDateValue?: string;

  /** Default time value */
  defaultTimeValue?: string;

  /** Default timezone value */
  defaultTimezoneValue?: string;

  /** Minimum date */
  minDate?: string;

  /** Maximum date */
  maxDate?: string;

  /** Minimum time */
  minTime?: string;

  /** Maximum time */
  maxTime?: string;

  /** Available timezones */
  timezones?: ITimezone[];

  /** Component size */
  size?: ComponentSize;

  /** Whether inputs are disabled */
  disabled?: boolean;

  /** Whether inputs are required */
  required?: boolean;

  /** Whether to show timezone selector */
  showTimezone?: boolean;

  /** Whether to show date picker */
  showDatePicker?: boolean;

  /** Time step in minutes */
  timeStep?: number;

  /** Layout direction */
  layout?: 'horizontal' | 'vertical';

  /** Error message */
  error?: string;

  /** Help text */
  helpText?: string;

  /** Date change handler */
  onDateChange?: (date: string) => void;

  /** Time change handler */
  onTimeChange?: (time: string) => void;

  /** Timezone change handler */
  onTimezoneChange?: (timezone: string) => void;

  /** DateTime change handler */
  onDateTimeChange?: (date: string, time: string, timezone: string) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Date time picker state interface
 */
export interface IDateTimePickerState {
  /** Date value */
  dateValue: string;

  /** Time value */
  timeValue: string;

  /** Timezone value */
  timezoneValue: string;

  /** Whether fields are touched */
  touched: boolean;

  /** Validation error */
  validationError: string | null;
}

/**
 * Date Time Picker Component - Molecule for comprehensive date/time selection
 */
class DateTimePicker extends PureComponent<IDateTimePickerProps, IDateTimePickerState> {
  constructor(props: IDateTimePickerProps) {
    super(props);

    this.state = {
      dateValue: props.dateValue || props.defaultDateValue || '',
      timeValue: props.timeValue || props.defaultTimeValue || '',
      timezoneValue: props.timezoneValue || props.defaultTimezoneValue || '',
      touched: false,
      validationError: null
    };
  }

  componentDidUpdate(prevProps: IDateTimePickerProps) {
    // Update values if props change
    const newState: Partial<IDateTimePickerState> = {};

    if (prevProps.dateValue !== this.props.dateValue && this.props.dateValue !== undefined) {
      newState.dateValue = this.props.dateValue;
    }

    if (prevProps.timeValue !== this.props.timeValue && this.props.timeValue !== undefined) {
      newState.timeValue = this.props.timeValue;
    }

    if (prevProps.timezoneValue !== this.props.timezoneValue && this.props.timezoneValue !== undefined) {
      newState.timezoneValue = this.props.timezoneValue;
    }

    if (Object.keys(newState).length > 0) {
      this.setState(newState as IDateTimePickerState, () => {
        this.validateDateTime();
      });
    }
  }

  /**
   * Handle date change
   */
  private handleDateChange = (date: string) => {
    this.setState({
      dateValue: date,
      touched: true
    }, () => {
      this.validateDateTime();
      this.notifyChange();
    });

    if (this.props.onDateChange) {
      this.props.onDateChange(date);
    }
  };

  /**
   * Handle time change
   */
  private handleTimeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const time = event.target.value;

    this.setState({
      timeValue: time,
      touched: true
    }, () => {
      this.validateDateTime();
      this.notifyChange();
    });

    if (this.props.onTimeChange) {
      this.props.onTimeChange(time);
    }
  };

  /**
   * Handle timezone change
   */
  private handleTimezoneChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const timezone = event.target.value;

    this.setState({
      timezoneValue: timezone,
      touched: true
    }, () => {
      this.validateDateTime();
      this.notifyChange();
    });

    if (this.props.onTimezoneChange) {
      this.props.onTimezoneChange(timezone);
    }
  };

  /**
   * Handle date picker toggle
   */
  private handleDatePickerClick = () => {
    // Date picker logic would go here
    // For now, just focus the date input
  };

  /**
   * Notify parent of complete date/time change
   */
  private notifyChange = () => {
    const { onDateTimeChange } = this.props;
    const { dateValue, timeValue, timezoneValue } = this.state;

    if (onDateTimeChange) {
      onDateTimeChange(dateValue, timeValue, timezoneValue);
    }
  };

  /**
   * Validate date and time
   */
  private validateDateTime = () => {
    const { required } = this.props;
    const { dateValue, timeValue, touched } = this.state;

    if (!touched) return;

    let error: string | null = null;

    // Required validation
    if (required && (!dateValue || !timeValue)) {
      error = 'Both date and time are required';
    }

    // Date/time logic validation could go here
    // (e.g., past dates not allowed, business hours, etc.)

    this.setState({ validationError: error });
  };

  /**
   * Get default timezones
   */
  private getDefaultTimezones = (): ITimezone[] => {
    return [
      { id: 'UTC', label: 'UTC', offset: 0 },
      { id: 'EST', label: 'Eastern Time', offset: -5 },
      { id: 'CST', label: 'Central Time', offset: -6 },
      { id: 'MST', label: 'Mountain Time', offset: -7 },
      { id: 'PST', label: 'Pacific Time', offset: -8 },
      { id: 'GMT', label: 'Greenwich Mean Time', offset: 0 },
      { id: 'CET', label: 'Central European Time', offset: 1 },
      { id: 'JST', label: 'Japan Standard Time', offset: 9 }
    ];
  };

  /**
   * Create date time picker styles
   */
  private createDateTimePickerStyles = (): string => {
    const { theme, layout = 'horizontal', size = 'md' } = this.props;

    return css`
      display: flex;
      align-items: center;
      gap: 0.75rem;

      /* Layout variations */
      ${layout === 'vertical' && css`
        flex-direction: column;
        align-items: stretch;
        gap: 1rem;
      `}

      ${layout === 'horizontal' && css`
        flex-direction: row;
        align-items: center;
      `}

      /* Size variations */
      ${size === 'sm' && css`
        gap: 0.5rem;

        ${layout === 'vertical' && css`
          gap: 0.75rem;
        `}
      `}

      ${size === 'lg' && css`
        gap: 1rem;

        ${layout === 'vertical' && css`
          gap: 1.25rem;
        `}
      `}

      ${size === 'xl' && css`
        gap: 1.25rem;

        ${layout === 'vertical' && css`
          gap: 1.5rem;
        `}
      `}

      .datetime-input-wrapper {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;

        .datetime-input-label {
          font-size: ${theme.typography.fontSize.sm};
          font-weight: 500;
          color: ${theme.colors.text};
          margin-bottom: 0.125rem;
        }
      }

      .time-input {
        padding: 0.5rem 0.75rem;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        background-color: #ffffff;
        color: ${theme.colors.text};
        font-size: ${theme.typography.fontSize.base};
        cursor: pointer;
        transition: all 0.2s ease-in-out;

        /* Size variations */
        ${size === 'sm' && css`
          padding: 0.375rem 0.5rem;
          font-size: ${theme.typography.fontSize.sm};
        `}

        ${size === 'lg' && css`
          padding: 0.625rem 1rem;
          font-size: ${theme.typography.fontSize.lg};
        `}

        ${size === 'xl' && css`
          padding: 0.75rem 1.25rem;
          font-size: ${theme.typography.fontSize.xl};
        `}

        &:focus {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 2px;
        }

        &:disabled {
          background-color: #f1f5f9;
          border-color: #e2e8f0;
          cursor: not-allowed;
          opacity: 0.6;
        }
      }

      .timezone-select {
        padding: 0.5rem 0.75rem;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        background-color: #ffffff;
        color: ${theme.colors.text};
        font-size: ${theme.typography.fontSize.base};
        cursor: pointer;
        min-width: 120px;

        /* Size variations */
        ${size === 'sm' && css`
          padding: 0.375rem 0.5rem;
          font-size: ${theme.typography.fontSize.sm};
          min-width: 100px;
        `}

        ${size === 'lg' && css`
          padding: 0.625rem 1rem;
          font-size: ${theme.typography.fontSize.lg};
          min-width: 140px;
        `}

        ${size === 'xl' && css`
          padding: 0.75rem 1.25rem;
          font-size: ${theme.typography.fontSize.xl};
          min-width: 160px;
        `}

        &:focus {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 2px;
        }

        &:disabled {
          background-color: #f1f5f9;
          border-color: #e2e8f0;
          cursor: not-allowed;
          opacity: 0.6;
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      dateId,
      timeId,
      timezoneId,
      dateLabel = 'Date',
      timeLabel = 'Time',
      timezoneLabel = 'Timezone',
      minDate,
      maxDate,
      minTime,
      maxTime,
      timezones,
      size,
      disabled,
      required,
      showTimezone = true,
      showDatePicker = true,
      timeStep = 15,
      error,
      helpText,
      className = '',
      testId
    } = this.props;

    const { dateValue, timeValue, timezoneValue, validationError } = this.state;
    const displayError = error || validationError;
    const availableTimezones = timezones || this.getDefaultTimezones();

    return (
      <div
        className={cx('datetime-picker', this.createDateTimePickerStyles(), className)}
        data-testid={testId}
      >
        <FormGroup layout="horizontal" theme={this.props.theme}>
          <div className="datetime-input-wrapper">
            <label
              htmlFor={dateId}
              className="datetime-input-label"
            >
              {dateLabel}
              {required && <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>}
            </label>
            <DateInput
              id={dateId}
              value={dateValue}
              placeholder="Select date"
              min={minDate}
              max={maxDate}
              size={size}
              disabled={disabled}
              required={required}
              showPicker={showDatePicker}
              onChange={this.handleDateChange}
              onPickerClick={this.handleDatePickerClick}
              theme={this.props.theme}
            />
          </div>

          <div className="datetime-input-wrapper">
            <label
              htmlFor={timeId}
              className="datetime-input-label"
            >
              {timeLabel}
              {required && <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>}
            </label>
            <input
              id={timeId}
              type="time"
              value={timeValue}
              min={minTime}
              max={maxTime}
              step={timeStep * 60} // Convert minutes to seconds
              disabled={disabled}
              required={required}
              className="time-input"
              onChange={this.handleTimeChange}
            />
          </div>

          {showTimezone && (
            <div className="datetime-input-wrapper">
              <label
                htmlFor={timezoneId}
                className="datetime-input-label"
              >
                {timezoneLabel}
              </label>
              <select
                id={timezoneId}
                value={timezoneValue}
                disabled={disabled}
                className="timezone-select"
                onChange={this.handleTimezoneChange}
              >
                <option value="">Select timezone</option>
                {availableTimezones.map((tz) => (
                  <option key={tz.id} value={tz.id}>
                    {tz.label} (UTC{tz.offset >= 0 ? '+' : ''}{tz.offset})
                  </option>
                ))}
              </select>
            </div>
          )}
        </FormGroup>

        {displayError && (
          <FormError theme={this.props.theme}>
            {displayError}
          </FormError>
        )}

        {helpText && !displayError && (
          <FormHelp theme={this.props.theme}>
            {helpText}
          </FormHelp>
        )}
      </div>
    );
  }
}

export default DateTimePicker;
