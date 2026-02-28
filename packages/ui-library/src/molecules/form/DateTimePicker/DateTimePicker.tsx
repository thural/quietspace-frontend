import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';
import FormFieldGroup from '../FormFieldGroup';
import DateInput from '../../../atoms/calendar/DateInput/DateInput';
import TimePicker from '../TimePicker/TimePicker';
import type { IFormFieldGroupProps } from '../FormFieldGroup/interfaces/IFormFieldGroup';
import type { IDateInputProps } from '../../../atoms/calendar/DateInput/interfaces/IDateInput';
import type { ITimePickerProps } from '../TimePicker/interfaces/ITimePicker';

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
  dateRenderer?: (props: IDateInputProps) => ReactNode;
  /** Custom time picker renderer */
  timeRenderer?: (props: ITimePickerProps) => ReactNode;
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
 * DateTimePicker - Date + time selection with timezone support
 * 
 * This molecule component combines date and time selection with timezone support,
 * providing a comprehensive date time picker with validation and accessibility.
 */
class DateTimePicker extends PureComponent<IDateTimePickerProps, IDateTimePickerState> {
  private containerRef = React.createRef<HTMLDivElement>();

  constructor(props: IDateTimePickerProps) {
    super(props);
    
    this.state = {
      isFocused: false,
      isHovered: false,
      selectedDateTime: {
        date: props.value?.date || null,
        time: props.value?.time || {
          hours: 0,
          minutes: 0,
          seconds: 0,
          period: 'AM'
        }
      },
      validationError: null,
      isValid: true,
      hasBeenValidated: false
    };
  }

  /**
   * Validate date time value
   */
  private validateDateTime = (dateTime: IDateTimeValue): string | null => {
    const { required, minDateTime, maxDateTime } = this.props;
    
    if (required && (!dateTime.date && (!dateTime.time || dateTime.time.hours === 0 && dateTime.time.minutes === 0 && dateTime.time.seconds === 0))) {
      return 'Date time is required';
    }
    
    if (dateTime.date && minDateTime) {
      const combinedDateTime = new Date(dateTime.date);
      combinedDateTime.setHours(dateTime.time?.hours || 0);
      combinedDateTime.setMinutes(dateTime.time?.minutes || 0);
      combinedDateTime.setSeconds(dateTime.time?.seconds || 0);
      
      if (combinedDateTime < minDateTime) {
        return 'Date time is before minimum allowed';
      }
    }
    
    if (dateTime.date && maxDateTime) {
      const combinedDateTime = new Date(dateTime.date);
      combinedDateTime.setHours(dateTime.time?.hours || 0);
      combinedDateTime.setMinutes(dateTime.time?.minutes || 0);
      combinedDateTime.setSeconds(dateTime.time?.seconds || 0);
      
      if (combinedDateTime > maxDateTime) {
        return 'Date time is after maximum allowed';
      }
    }
    
    return null;
  };

  /**
   * Handle date change
   */
  private handleDateChange = (date: Date | null): void => {
    const { onChange } = this.props;
    const { selectedDateTime } = this.state;
    
    const newDateTime: IDateTimeValue = {
      ...selectedDateTime,
      date
    };
    
    this.setState({ 
      selectedDateTime: newDateTime,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newDateTime);
    }
  };

  /**
   * Handle time change
   */
  private handleTimeChange = (time: any): void => {
    const { onChange } = this.props;
    const { selectedDateTime } = this.state;
    
    const newDateTime: IDateTimeValue = {
      ...selectedDateTime,
      time
    };
    
    this.setState({ 
      selectedDateTime: newDateTime,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newDateTime);
    }
  };

  /**
   * Handle timezone change
   */
  private handleTimezoneChange = (timezone: string): void => {
    const { onTimezoneChange } = this.props;
    
    if (onTimezoneChange) {
      onTimezoneChange(timezone);
    }
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { onChange } = this.props;
    
    const emptyDateTime: IDateTimeValue = {
      date: null,
      time: {
        hours: 0,
        minutes: 0,
        seconds: 0,
        period: 'AM'
      }
    };
    
    this.setState({ 
      selectedDateTime: emptyDateTime,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(emptyDateTime);
    }
  };

  /**
   * Handle container focus
   */
  private handleContainerFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    const { onFocus } = this.props;
    
    this.setState({ isFocused: true });
    
    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle container blur
   */
  private handleContainerBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    const { onBlur } = this.props;
    
    this.setState({ isFocused: false });
    
    if (onBlur) {
      onBlur(event);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Get CSS styles for container
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, size = 'md', hasError, disabled } = this.props;
    const { isFocused, isHovered } = this.state;
    
    const sizeStyles = {
      sm: { gap: '0.5rem', fontSize: '0.875rem' },
      md: { gap: '0.75rem', fontSize: '1rem' },
      lg: { gap: '1rem', fontSize: '1.125rem' }
    };
    
    const styles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: theme ? getSpacing(theme, 'md') : sizeStyles[size].gap,
      fontSize: theme ? getTypography(theme, 'fontSize.md') : sizeStyles[size].fontSize,
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none'
    };
    
    if (isFocused) {
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    } else if (isHovered) {
      styles.boxShadow = `0 2px 4px rgba(0, 0, 0.1)`;
    }
    
    if (disabled) {
      styles.opacity = '0.6';
      styles.pointerEvents = 'none';
    }
    
    if (hasError) {
      styles.borderColor = theme ? getColor(theme, 'error.500') : '#f44336';
      if (isFocused) {
        styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'error.200') : '#ffcdd2'}`;
      }
    }
    
    return styles;
  };

  /**
   * Get CSS styles for date time container
   */
  private getDateTimeContainerStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      display: 'flex',
      gap: theme ? getSpacing(theme, 'sm') : '0.5rem',
      alignItems: 'center',
      flexWrap: 'wrap'
    };
  };

  /**
   * Get CSS styles for timezone container
   */
  private getTimezoneContainerStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      display: 'flex',
      flexDirection: 'column',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      marginTop: theme ? getSpacing(theme, 'sm') : '0.5rem',
      padding: theme ? getSpacing(theme, 'sm') : '0.5rem',
      border: theme ? `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      backgroundColor: theme ? getColor(theme, 'neutral.50') : '#f8f9fa'
    };
  };

  /**
   * Get CSS styles for clear button
   */
  private getClearButtonStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      background: 'none',
      border: 'none',
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      cursor: 'pointer',
      padding: theme ? getSpacing(theme, 'xs') : '0.25rem',
      fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
      marginTop: theme ? getSpacing(theme, 'xs') : '0.25rem',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };
  };

  /**
   * Get accessibility label
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, required } = this.props;
    
    if (ariaLabel) return ariaLabel;
    
    let label = 'Date time picker';
    if (required) label += ' (required)';
    
    return label;
  };

  /**
   * Format date time display
   */
  private getDateTimeDisplay = (): string => {
    const { selectedDateTime } = this.state;
    const { dateTimeFormatter } = this.props;
    
    if (dateTimeFormatter) {
      return dateTimeFormatter(selectedDateTime);
    }
    
    if (!selectedDateTime.date && (!selectedDateTime.time || selectedDateTime.time.hours === 0 && selectedDateTime.time.minutes === 0)) {
      return 'Select date and time';
    }
    
    const dateStr = selectedDateTime.date?.toLocaleDateString() || '';
    const timeStr = selectedDateTime.time ? 
      `${selectedDateTime.time.hours.toString().padStart(2, '0')}:${selectedDateTime.time.minutes.toString().padStart(2, '0')}` : '';
    
    return dateStr && timeStr ? `${dateStr} ${timeStr}` : dateStr || timeStr || '';
  };

  /**
   * Render component
   */
  render(): ReactNode {
    const {
      value,
      theme,
      className,
      datePlaceholder = 'Select date',
      timePlaceholder = 'Select time',
      disabled,
      required,
      hasError,
      minDateTime,
      maxDateTime,
      dateFormat,
      timeFormat = '24h',
      showSeconds = false,
      showPeriod = false,
      showCalendar = true,
      showTimePicker = true,
      timezones = [],
      timezone,
      clearable = false,
      dateFormatter,
      timeFormatter,
      dateTimeFormatter,
      dateRenderer,
      timeRenderer,
      timezoneRenderer,
      ariaLabel,
      testId,
      size
    } = this.props;
    
    const { selectedDateTime } = this.state;
    const validationError = this.validateDateTime(selectedDateTime);
    
    return (
      <div
        ref={this.containerRef}
        style={this.getContainerStyles()}
        className={className}
        onFocus={this.handleContainerFocus}
        onBlur={this.handleContainerBlur}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        role="group"
        aria-label={this.getAriaLabel()}
        data-testid={testId || 'date-time-picker'}
      >
        {/* Date and Time Container */}
        <div style={this.getDateTimeContainerStyles()}>
          {/* Date Input */}
          {showCalendar && (
            dateRenderer ? (
              dateRenderer({
                value: selectedDateTime.date,
                onChange: this.handleDateChange,
                placeholder: datePlaceholder,
                disabled,
                theme,
                dateFormat,
                dateFormatter
              })
            ) : (
              <DateInput
                value={selectedDateTime.date}
                onChange={this.handleDateChange}
                placeholder={datePlaceholder}
                disabled={disabled}
                theme={theme}
                dateFormat={dateFormat}
                dateFormatter={dateFormatter}
                size={size}
              />
            )
          )}
          
          {/* Time Picker */}
          {showTimePicker && (
            timeRenderer ? (
              timeRenderer({
                value: selectedDateTime.time,
                onChange: this.handleTimeChange,
                placeholder: timePlaceholder,
                disabled,
                theme,
                format: timeFormat,
                showSeconds,
                showPeriod,
                size
              })
            ) : (
              <TimePicker
                value={selectedDateTime.time}
                onChange={this.handleTimeChange}
                placeholder={timePlaceholder}
                disabled={disabled}
                theme={theme}
                format={timeFormat}
                showSeconds={showSeconds}
                showPeriod={showPeriod}
                size={size}
              />
            )
          )}
        </div>
        
        {/* Timezone Selector */}
        {timezones.length > 0 && (
          <div style={this.getTimezoneContainerStyles()}>
            <div style={{ 
              color: theme ? getColor(theme, 'text.secondary') : '#666666',
              fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
              fontWeight: theme ? getTypography(theme, 'fontWeight.medium') : '500'
            }}>
              Timezone
            </div>
            {timezoneRenderer ? (
              timezoneRenderer(timezones, timezone || '', this.handleTimezoneChange)
            ) : (
              <select
                value={timezone || ''}
                onChange={(e) => this.handleTimezoneChange(e.target.value)}
                style={{
                  width: '100%',
                  padding: theme ? getSpacing(theme, 'xs') : '0.25rem',
                  border: theme ? `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
                  borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
                  backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
                  fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem'
                }}
              >
                <option value="">Select timezone</option>
                {timezones.map((tz) => (
                  <option key={tz.id} value={tz.id}>
                    {tz.name} ({tz.offset})
                  </option>
                ))}
              </select>
            )}
          </div>
        )}
        
        {/* Date Time Display */}
        <div style={{
          fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
          color: theme ? getColor(theme, 'text.secondary') : '#666666',
          fontStyle: 'italic',
          marginTop: '0.25rem'
        }}>
          {this.getDateTimeDisplay()}
        </div>
        
        {/* Clear Button */}
        {clearable && (selectedDateTime.date || (selectedDateTime.time && (selectedDateTime.time.hours > 0 || selectedDateTime.time.minutes > 0 || selectedDateTime.time.seconds > 0))) && (
          <button
            type="button"
            onClick={this.handleClear}
            style={this.getClearButtonStyles()}
          >
            Clear
          </button>
        )}
      </div>
    );
  }
}

export default DateTimePicker;
