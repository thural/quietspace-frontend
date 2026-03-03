import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IDateTimePickerProps, IDateTimePickerState, IDateTimePickerInputProps, IDateTimePickerCalendarProps, IDateTimePickerTimeProps } from './interfaces/IDateTimePicker';
import {
  createDateTimePickerStyles,
  createResponsiveStyles,
  createDateTimePickerAnimations
} from './styles/DateTimePicker.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import { Input } from '../../atoms/Input';
import Text from '../../atoms/Text';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * DateTimePicker Component
 * 
 * Enterprise-grade date time picker component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */
class DateTimePicker extends React.PureComponent<IDateTimePickerProps, IDateTimePickerState> {
  static defaultProps: Partial<IDateTimePickerProps> = {
    variant: 'default',
    size: 'md',
    selection: 'single',
    format: 'MM/DD/YYYY HH:mm',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading date time picker...',
    showClear: true,
    showToday: true,
    showNow: true,
    showTime: true,
    showSeconds: false,
    showPeriod: true,
    showIcon: true,
    placeholder: 'Select date and time',
    timeStep: 1,
    ariaLive: 'polite'
  };

  private dropdownRef = React.createRef<HTMLDivElement>();
  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: IDateTimePickerProps) {
    super(props);

    const defaultDateTime = props.value || props.defaultValue || null;
    this.state = {
      isMounted: false,
      value: defaultDateTime,
      inputValue: this.formatDateTime(defaultDateTime, props.format),
      isOpen: false,
      isFocused: false,
      loading: false,
      activeTab: 'date'
    };
  }

  /**
   * Component did mount - set up date time picker
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('mousedown', this.handleDocumentClick);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IDateTimePickerProps): void {
    const { value, format } = this.props;
    const { value: stateValue } = this.state;

    if (prevProps.value !== value) {
      this.setState({
        value: value || null,
        inputValue: this.formatDateTime(value || null, format)
      });
    }

    if (prevProps.format !== format) {
      this.setState({
        inputValue: this.formatDateTime(stateValue, format)
      });
    }
  }

  /**
   * Component will unmount - clean up date time picker
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('mousedown', this.handleDocumentClick);
  }

  /**
   * Handle document click for closing dropdown
   */
  private handleDocumentClick = (e: MouseEvent): void => {
    if (this.dropdownRef.current && !this.dropdownRef.current.contains(e.target as Node)) {
      this.closeDropdown();
    }
  };

  /**
   * Format date time to string
   */
  private formatDateTime = (dateTime: Date | [Date, Date] | null, format?: string | DateTimePickerFormat): string => {
    if (!dateTime) return '';

    const { formatFunction, showSeconds } = this.props;

    if (formatFunction) {
      return formatFunction(dateTime);
    }

    const dateTimeFormat = format || this.props.format;

    if (Array.isArray(dateTime)) {
      const [start, end] = dateTime;
      return `${this.formatSingleDateTime(start, dateTimeFormat, showSeconds)} - ${this.formatSingleDateTime(end, dateTimeFormat, showSeconds)}`;
    }

    return this.formatSingleDateTime(dateTime, dateTimeFormat, showSeconds);
  };

  /**
   * Format single date time to string
   */
  private formatSingleDateTime = (dateTime: Date, format: string | DateTimePickerFormat, showSeconds?: boolean): string => {
    const day = dateTime.getDate().toString().padStart(2, '0');
    const month = (dateTime.getMonth() + 1).toString().padStart(2, '0');
    const year = dateTime.getFullYear();
    const hours = dateTime.getHours().toString().padStart(2, '0');
    const minutes = dateTime.getMinutes().toString().padStart(2, '0');
    const seconds = dateTime.getSeconds().toString().padStart(2, '0');

    let dateStr = '';
    let timeStr = '';

    switch (format) {
      case 'MM/DD/YYYY HH:mm':
        dateStr = `${month}/${day}/${year}`;
        timeStr = showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
        break;
      case 'DD/MM/YYYY HH:mm':
        dateStr = `${day}/${month}/${year}`;
        timeStr = showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
        break;
      case 'YYYY-MM-DD HH:mm':
        dateStr = `${year}-${month}-${day}`;
        timeStr = showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
        break;
      case 'MM-DD-YYYY HH:mm':
        dateStr = `${month}-${day}-${year}`;
        timeStr = showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
        break;
      case 'DD-MM-YYYY HH:mm':
        dateStr = `${day}-${month}-${year}`;
        timeStr = showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
        break;
      default:
        dateStr = `${month}/${day}/${year}`;
        timeStr = showSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
    }

    return `${dateStr} ${timeStr}`;
  };

  /**
   * Parse string to date time
   */
  private parseDateTime = (value: string): Date | [Date, Date] | null => {
    const { parseFunction, format, showSeconds } = this.props;

    if (parseFunction) {
      return parseFunction(value);
    }

    const dateTimeFormat = format || this.props.format;

    // Handle range selection
    if (value.includes(' - ')) {
      const [startStr, endStr] = value.split(' - ');
      const startDate = this.parseSingleDateTime(startStr, dateTimeFormat, showSeconds);
      const endDate = this.parseSingleDateTime(endStr, dateTimeFormat, showSeconds);

      if (startDate && endDate) {
        return [startDate, endDate];
      }
      return null;
    }

    const dateTime = this.parseSingleDateTime(value, dateTimeFormat, showSeconds);
    return dateTime;
  };

  /**
   * Parse single string to date time
   */
  private parseSingleDateTime = (value: string, format: string | DateTimePickerFormat, showSeconds?: boolean): Date | null => {
    if (!value) return null;

    // Split date and time parts
    const parts = value.split(' ');
    if (parts.length < 2) return null;

    const datePart = parts[0];
    const timePart = parts[1];

    // Parse date
    const dateParts = datePart.split(/[\/\-]/);
    if (dateParts.length !== 3) return null;

    let day: number, month: number, year: number;

    switch (format) {
      case 'MM/DD/YYYY HH:mm':
      case 'MM-DD-YYYY HH:mm':
        month = parseInt(dateParts[0]);
        day = parseInt(dateParts[1]);
        year = parseInt(dateParts[2]);
        break;
      case 'DD/MM/YYYY HH:mm':
      case 'DD-MM-YYYY HH:mm':
        day = parseInt(dateParts[0]);
        month = parseInt(dateParts[1]);
        year = parseInt(dateParts[2]);
        break;
      case 'YYYY-MM-DD HH:mm':
        year = parseInt(dateParts[0]);
        month = parseInt(dateParts[1]);
        day = parseInt(dateParts[2]);
        break;
      default:
        return null;
    }

    // Parse time
    const timeParts = timePart.split(':');
    if (timeParts.length < 2) return null;

    const hours = parseInt(timeParts[0]);
    const minutes = parseInt(timeParts[1]);
    const seconds = showSeconds && timeParts.length > 2 ? parseInt(timeParts[2]) : 0;

    if (isNaN(day) || isNaN(month) || isNaN(year) || isNaN(hours) || isNaN(minutes) || isNaN(seconds)) return null;
    if (month < 1 || month > 12) return null;
    if (day < 1 || day > 31) return null;
    if (hours < 0 || hours > 23) return null;
    if (minutes < 0 || minutes > 59) return null;
    if (seconds < 0 || seconds > 59) return null;

    return new Date(year, month - 1, day, hours, minutes, seconds);
  };

  /**
   * Open dropdown
   */
  private openDropdown = (): void => {
    const { disabled, readonly, onOpen } = this.props;

    if (disabled || readonly) return;

    this.setState({ isOpen: true });
    onOpen?.();
  };

  /**
   * Close dropdown
   */
  private closeDropdown = (): void => {
    const { onClose } = this.props;

    this.setState({ isOpen: false });
    onClose?.();
  };

  /**
   * Handle input change
   */
  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { disabled, readonly, onChange, format } = this.props;
    const value = e.target.value;

    if (disabled || readonly) return;

    this.setState({ inputValue: value });

    const parsedDateTime = this.parseDateTime(value);
    if (parsedDateTime) {
      this.setState({ value: parsedDateTime });
      onChange?.(parsedDateTime);
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (e: React.FocusEvent<HTMLInputElement>): void => {
    const { disabled, readonly, onFocus } = this.props;

    if (disabled || readonly) return;

    this.setState({ isFocused: true });
    onFocus?.(e);
    this.openDropdown();
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (e: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });
    onBlur?.(e);
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { disabled, readonly, onClear, onChange } = this.props;

    if (disabled || readonly) return;

    this.setState({
      value: null,
      inputValue: ''
    });

    onClear?.();
    onChange?.(null);
  };

  /**
   * Handle icon click
   */
  private handleIconClick = (): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    if (this.state.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  };

  /**
   * Handle tab change
   */
  private handleTabChange = (tab: 'date' | 'time'): void => {
    this.setState({ activeTab: tab });
  };

  /**
   * Handle calendar date time change
   */
  private handleCalendarChange = (dateTime: Date | [Date, Date] | null): void => {
    const { onChange, format } = this.props;

    this.setState({
      value: dateTime,
      inputValue: this.formatDateTime(dateTime, format)
    });

    onChange?.(dateTime);
  };

  /**
   * Handle time change
   */
  private handleTimeChange = (dateTime: Date | [Date, Date] | null): void => {
    const { onChange, format } = this.props;

    this.setState({
      value: dateTime,
      inputValue: this.formatDateTime(dateTime, format)
    });

    onChange?.(dateTime);
  };

  /**
   * Handle today button
   */
  private handleToday = (): void => {
    const now = new Date();
    this.handleCalendarChange(now);
  };

  /**
   * Handle now button
   */
  private handleNow = (): void => {
    const now = new Date();
    this.handleTimeChange(now);
  };

  /**
   * Check if two dates are the same day
   */
  private isSameDay = (date1: Date, date2: Date): boolean => {
    return date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate();
  };

  /**
   * Check if date is today
   */
  private isToday = (date: Date): boolean => {
    const today = new Date();
    return this.isSameDay(date, today);
  };

  /**
   * Check if date is selected
   */
  private isSelected = (date: Date): boolean => {
    const { value } = this.state;

    if (!value) return false;

    if (Array.isArray(value)) {
      return value.some(d => this.isSameDay(d, date));
    }

    return this.isSameDay(value, date);
  };

  /**
   * Check if date is in range
   */
  private isInRange = (date: Date): boolean => {
    const { value } = this.state;

    if (!Array.isArray(value) || value.length !== 2) {
      return false;
    }

    const [start, end] = value;
    return date > start && date < end;
  };

  /**
   * Check if date is range start
   */
  private isRangeStart = (date: Date): boolean => {
    const { value } = this.state;

    if (!Array.isArray(value) || value.length !== 2) {
      return false;
    }

    return this.isSameDay(value[0], date);
  };

  /**
   * Check if date is range end
   */
  private isRangeEnd = (date: Date): boolean => {
    const { value } = this.state;

    if (!Array.isArray(value) || value.length !== 2) {
      return false;
    }

    return this.isSameDay(value[1], date);
  };

  /**
   * Generate calendar days
   */
  private generateCalendarDays = (): Date[] => {
    const { value } = this.state;
    const currentDate = Array.isArray(value) ? value[0] : value || new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days: Date[] = [];

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push(date);
    }

    return days;
  };

  /**
   * Render input
   */
  private renderInput = (): ReactNode => {
    const { inputRender, disabled, readonly, placeholder, showClear, showIcon, size, theme } = this.props;
    const { inputValue, value } = this.state;

    const inputProps: IDateTimePickerInputProps = {
      value: inputValue,
      placeholder,
      disabled,
      readonly,
      onChange: this.handleInputChange,
      onFocus: this.handleInputFocus,
      onBlur: this.handleInputBlur,
      onClear: this.handleClear,
      showClear: showClear && value !== null,
      showIcon
    };

    if (inputRender) {
      return inputRender(inputProps);
    }

    return (
      <Container variant="default" className="datetime-picker-wrapper">
        <Input
          ref={this.inputRef}
          type="text"
          variant="outlined"
          size={size}
          theme={theme}
          value={inputValue}
          onChange={this.handleInputChange}
          onFocus={this.handleInputFocus}
          onBlur={this.handleInputBlur}
          onKeyDown={this.handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          readonly={readonly}
          className="datetime-picker-input"
        />

        {showClear && value !== null && !disabled && !readonly && (
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="datetime-picker-clear"
            onClick={this.handleClear}
            theme={theme}
          >
            <Text variant="body2">✕</Text>
          </Button>
        )}

        {showIcon && (
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="datetime-picker-icon"
            onClick={this.handleIconClick}
            theme={theme}
          >
            <Text variant="body2">📅</Text>
          </Button>
        )}
      </Container>
    );
  };

  /**
   * Render calendar
   */
  private renderCalendar = (): ReactNode => {
    const { calendarRender, minDateTime, maxDateTime, disabledDates, showToday, selection, theme } = this.props;
    const { value } = this.state;

    const calendarProps: IDateTimePickerCalendarProps = {
      value,
      selection: selection || 'single',
      minDate: minDateTime,
      maxDate: maxDateTime,
      disabledDates,
      onChange: this.handleCalendarChange,
      onClose: this.closeDropdown,
      showToday,
      className: 'datetime-picker-calendar'
    };

    if (calendarRender) {
      return calendarRender(calendarProps);
    }

    const days = this.generateCalendarDays();
    const currentDate = Array.isArray(value) ? value[0] : value || new Date();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <Container variant="default" className="datetime-picker-calendar">
        <Container variant="default" className="calendar-header">
          <Container variant="default" className="calendar-title">
            <Text variant="h4">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</Text>
          </Container>

          <Container variant="default" className="calendar-navigation">
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              onClick={() => {
                const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
                this.setState({ value: Array.isArray(value) ? [newDate, value[1]] : newDate });
              }}
            >
              <Text variant="body2">‹</Text>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              onClick={() => {
                const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
                this.setState({ value: Array.isArray(value) ? [newDate, value[1]] : newDate });
              }}
            >
              <Text variant="body2">›</Text>
            </Button>
          </Container>
        </Container>

        <Container variant="default" className="calendar-weekdays">
          {weekdayNames.map(day => (
            <Container key={day} variant="default" className="calendar-weekday">
              <Text variant="body2">{day}</Text>
            </Container>
          ))}
        </Container>

        <Container variant="default" className="calendar-days">
          {days.map((date, index) => {
            const isCurrentMonth = date.getMonth() === currentDate.getMonth();
            const isToday = this.isToday(date);
            const isSelected = this.isSelected(date);
            const isInRange = this.isInRange(date);
            const isRangeStart = this.isRangeStart(date);
            const isRangeEnd = this.isRangeEnd(date);

            return (
              <Button
                key={index}
                variant={isSelected ? 'primary' : isToday ? 'secondary' : 'ghost'}
                size="sm"
                theme={theme}
                className={`calendar-day ${!isCurrentMonth ? 'other-month' : ''} ${isInRange ? 'in-range' : ''} ${isRangeStart ? 'range-start' : ''} ${isRangeEnd ? 'range-end' : ''}`}
                onClick={() => this.handleCalendarChange(date)}
              >
                <Text variant="body2">{date.getDate()}</Text>
              </Button>
            );
          })}
        </Container>

        {showToday && (
          <Container variant="default" className="calendar-footer">
            <Button
              variant="primary"
              size="sm"
              theme={theme}
              className="calendar-today-button"
              onClick={this.handleToday}
            >
              <Text variant="body2">Today</Text>
            </Button>
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render time picker
   */
  private renderTimePicker = (): ReactNode => {
    const { theme, timeRender, showSeconds, showPeriod, minDateTime, maxDateTime, timeStep, showNow } = this.props;
    const { value } = this.state;

    const timeProps: IDateTimePickerTimeProps = {
      value,
      showSeconds,
      showPeriod,
      minTime: minDateTime,
      maxTime: maxDateTime,
      step: timeStep,
      onChange: this.handleTimeChange,
      onClose: this.closeDropdown,
      showNow,
      className: 'datetime-picker-time'
    };

    if (timeRender) {
      return timeRender(timeProps);
    }

    const currentTime = Array.isArray(value) ? value[0] : value || new Date();
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const seconds = currentTime.getSeconds();

    let displayHours = hours;
    let period = 'AM';

    if (showPeriod) {
      period = hours >= 12 ? 'PM' : 'AM';
      displayHours = hours % 12 || 12;
    }

    return (
      <div className="datetime-picker-time">
        <div className="time-header">
          <div className="time-title">
            Select Time
          </div>
        </div>

        <div className="time-controls">
          <input
            type="number"
            className="time-input"
            value={displayHours}
            min={showPeriod ? 1 : 0}
            max={showPeriod ? 12 : 23}
            onChange={(e) => {
              const newHours = parseInt(e.target.value);
              if (!isNaN(newHours)) {
                const newTime = new Date();
                if (showPeriod) {
                  const adjustedHours = period === 'PM' && newHours < 12 ? newHours + 12 : newHours;
                  newTime.setHours(adjustedHours, minutes, seconds, 0);
                } else {
                  newTime.setHours(newHours, minutes, seconds, 0);
                }
                this.handleTimeChange(newTime);
              }
            }}
          />

          <span className="time-separator">:</span>

          <input
            type="number"
            className="time-input"
            value={minutes}
            min={0}
            max={59}
            onChange={(e) => {
              const newMinutes = parseInt(e.target.value);
              if (!isNaN(newMinutes)) {
                const newTime = new Date();
                newTime.setHours(hours, newMinutes, seconds, 0);
                this.handleTimeChange(newTime);
              }
            }}
          />

          {showSeconds && (
            <>
              <span className="time-separator">:</span>

              <input
                type="number"
                className="time-input"
                value={seconds}
                min={0}
                max={59}
                onChange={(e) => {
                  const newSeconds = parseInt(e.target.value);
                  if (!isNaN(newSeconds)) {
                    const newTime = new Date();
                    newTime.setHours(hours, minutes, newSeconds, 0);
                    this.handleTimeChange(newTime);
                  }
                }}
              />
            </>
          )}

          {showPeriod && (
            <div className="time-period">
              <Button
                variant="ghost"
                size="xs"
                theme={theme}
                className={`period-button ${period === 'AM' ? 'active' : ''}`}
                onClick={() => {
                  const newTime = new Date();
                  if (period === 'PM' && hours >= 12) {
                    newTime.setHours(hours - 12, minutes, seconds, 0);
                  } else if (period === 'AM' && hours < 12) {
                    newTime.setHours(hours + 12, minutes, seconds, 0);
                  }
                  this.handleTimeChange(newTime);
                }}
              >
                <Text variant="caption">AM</Text>
              </Button>
              <Button
                variant="ghost"
                size="xs"
                theme={theme}
                className={`period-button ${period === 'PM' ? 'active' : ''}`}
                onClick={() => {
                  const newTime = new Date();
                  if (period === 'AM' && hours < 12) {
                    newTime.setHours(hours + 12, minutes, seconds, 0);
                  } else if (period === 'PM' && hours >= 12) {
                    newTime.setHours(hours - 12, minutes, seconds, 0);
                  }
                  this.handleTimeChange(newTime);
                }}
              >
                <Text variant="caption">PM</Text>
              </Button>
            </div>
          )}
        </div>

        {showNow && (
          <div className="time-footer">
            <Button
              variant="primary"
              size="sm"
              theme={theme}
              className="time-now-button"
              onClick={this.handleNow}
            >
              <Text variant="body2">Now</Text>
            </Button>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="datetime-picker-loading">
        <StatusIndicator
          theme={this.props.theme}
          status="loading"
          size="sm"
          variant="subtle"
        />
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 DateTimePicker Error
        </div>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          🔄 Reload
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      selection = 'single',
      format = 'MM/DD/YYYY HH:mm',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showTime = true,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isOpen, activeTab } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const dateTimePickerStyles = createDateTimePickerStyles(theme, {
      variant,
      size,
      selection,
      bordered,
      disabled,
      loading,
      showClear: this.props.showClear,
      showToday: this.props.showToday,
      showNow: this.props.showNow,
      showTime,
      showSeconds: this.props.showSeconds,
      showPeriod: this.props.showPeriod,
      showIcon: this.props.showIcon,
      isOpen,
      activeTab
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createDateTimePickerAnimations();

    return (
      <Container
        variant="default"
        className={css`${dateTimePickerStyles} ${responsiveStyles} ${animations}`}
        ref={this.dropdownRef}
        role="group"
        aria-label={ariaLabel || 'Date Time Picker'}
        aria-live={ariaLive}
        testId={testId}
        id={id}
      >
        {this.renderInput()}

        <Container variant="default" className="datetime-picker-dropdown">
          {showTime && (
            <Container variant="default" className="datetime-picker-tabs">
              <Button
                variant={activeTab === 'date' ? 'primary' : 'ghost'}
                size="sm"
                className={`datetime-picker-tab ${activeTab === 'date' ? 'active' : ''}`}
                onClick={() => this.handleTabChange('date')}
                theme={theme}
              >
                <Text variant="body2">Date</Text>
              </Button>
              <Button
                variant={activeTab === 'time' ? 'primary' : 'ghost'}
                size="sm"
                className={`datetime-picker-tab ${activeTab === 'time' ? 'active' : ''}`}
                onClick={() => this.handleTabChange('time')}
                theme={theme}
              >
                <Text variant="body2">Time</Text>
              </Button>
            </Container>
          )}

          <Container variant="default" className="datetime-picker-content">
            {this.renderCalendar()}
            {showTime && this.renderTimePicker()}
          </Container>
        </Container>
      </Container>
    );
  }
}

export default DateTimePicker;
