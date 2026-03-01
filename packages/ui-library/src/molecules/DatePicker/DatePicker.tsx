/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IDatePickerProps, IDatePickerState, IDatePickerInputProps, IDatePickerCalendarProps } from './interfaces/IDatePicker';
import {
  createDatePickerStyles,
  createResponsiveStyles,
  createDatePickerAnimations
} from './styles/DatePicker.styles';

/**
 * DatePicker Component
 * 
 * Enterprise-grade date picker component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class DatePicker extends React.PureComponent<IDatePickerProps, IDatePickerState> {
  static defaultProps: Partial<IDatePickerProps> = {
    variant: 'default',
    size: 'md',
    selection: 'single',
    format: 'MM/DD/YYYY',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading date picker...',
    showClear: true,
    showToday: true,
    showTime: false,
    showIcon: true,
    placeholder: 'Select date',
    ariaLive: 'polite'
  };

  private dropdownRef = React.createRef<HTMLDivElement>();
  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: IDatePickerProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      value: props.value || props.defaultValue || null,
      inputValue: this.formatDate(props.value || props.defaultValue || null, props.format),
      isOpen: false,
      isFocused: false,
      loading: false
    };
  }

  /**
   * Component did mount - set up date picker
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('mousedown', this.handleDocumentClick);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IDatePickerProps): void {
    const { value, format } = this.props;
    const { value: stateValue } = this.state;

    if (prevProps.value !== value) {
      this.setState({ 
        value: value || null,
        inputValue: this.formatDate(value || null, format)
      });
    }

    if (prevProps.format !== format) {
      this.setState({ 
        inputValue: this.formatDate(stateValue, format)
      });
    }
  }

  /**
   * Component will unmount - clean up date picker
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
   * Format date to string
   */
  private formatDate = (date: Date | [Date, Date] | null, format?: string | DatePickerFormat): string => {
    if (!date) return '';

    const { formatFunction } = this.props;
    
    if (formatFunction) {
      return formatFunction(date);
    }

    const dateFormat = format || this.props.format;
    
    if (Array.isArray(date)) {
      const [start, end] = date;
      return `${this.formatSingleDate(start, dateFormat)} - ${this.formatSingleDate(end, dateFormat)}`;
    }

    return this.formatSingleDate(date, dateFormat);
  };

  /**
   * Format single date to string
   */
  private formatSingleDate = (date: Date, format: string | DatePickerFormat): string => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    switch (format) {
      case 'MM/DD/YYYY':
        return `${month}/${day}/${year}`;
      case 'DD/MM/YYYY':
        return `${day}/${month}/${year}`;
      case 'YYYY-MM-DD':
        return `${year}-${month}-${day}`;
      case 'MM-DD-YYYY':
        return `${month}-${day}-${year}`;
      case 'DD-MM-YYYY':
        return `${day}-${month}-${year}`;
      default:
        return `${month}/${day}/${year}`;
    }
  };

  /**
   * Parse string to date
   */
  private parseDate = (value: string): Date | [Date, Date] | null => {
    const { parseFunction, format } = this.props;
    
    if (parseFunction) {
      return parseFunction(value);
    }

    const dateFormat = format || this.props.format;
    
    // Handle range selection
    if (value.includes(' - ')) {
      const [startStr, endStr] = value.split(' - ');
      const startDate = this.parseSingleDate(startStr, dateFormat);
      const endDate = this.parseSingleDate(endStr, dateFormat);
      
      if (startDate && endDate) {
        return [startDate, endDate];
      }
      return null;
    }

    const date = this.parseSingleDate(value, dateFormat);
    return date;
  };

  /**
   * Parse single string to date
   */
  private parseSingleDate = (value: string, format: string | DatePickerFormat): Date | null => {
    if (!value) return null;

    const parts = value.split(/[\/\-]/);
    if (parts.length !== 3) return null;

    let day: number, month: number, year: number;

    switch (format) {
      case 'MM/DD/YYYY':
      case 'MM-DD-YYYY':
        month = parseInt(parts[0]);
        day = parseInt(parts[1]);
        year = parseInt(parts[2]);
        break;
      case 'DD/MM/YYYY':
      case 'DD-MM-YYYY':
        day = parseInt(parts[0]);
        month = parseInt(parts[1]);
        year = parseInt(parts[2]);
        break;
      case 'YYYY-MM-DD':
        year = parseInt(parts[0]);
        month = parseInt(parts[1]);
        day = parseInt(parts[2]);
        break;
      default:
        return null;
    }

    if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
    if (month < 1 || month > 12) return null;
    if (day < 1 || day > 31) return null;

    const date = new Date(year, month - 1, day);
    return date;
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

    const parsedDate = this.parseDate(value);
    if (parsedDate) {
      this.setState({ value: parsedDate });
      onChange?.(parsedDate);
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
   * Handle calendar date change
   */
  private handleCalendarChange = (date: Date | [Date, Date] | null): void => {
    const { onChange, format } = this.props;

    this.setState({ 
      value: date,
      inputValue: this.formatDate(date, format)
    });

    onChange?.(date);
    this.closeDropdown();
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
    const { inputRender, disabled, readonly, placeholder, showClear, showIcon } = this.props;
    const { inputValue, value } = this.state;

    const inputProps: IDatePickerInputProps = {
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
      <div className="date-picker-wrapper">
        <input
          ref={this.inputRef}
          type="text"
          className="date-picker-input"
          value={inputValue}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readonly}
          onChange={this.handleInputChange}
          onFocus={this.handleInputFocus}
          onBlur={this.handleInputBlur}
        />
        
        {showClear && value !== null && !disabled && !readonly && (
          <button
            type="button"
            className="date-picker-clear"
            onClick={this.handleClear}
          >
            ✕
          </button>
        )}
        
        {showIcon && (
          <button
            type="button"
            className="date-picker-icon"
            onClick={this.handleIconClick}
          >
            📅
          </button>
        )}
      </div>
    );
  };

  /**
   * Render calendar
   */
  private renderCalendar = (): ReactNode => {
    const { calendarRender, minDate, maxDate, disabledDates, showToday, selection } = this.props;
    const { value } = this.state;

    const calendarProps: IDatePickerCalendarProps = {
      value,
      selection: selection || 'single',
      minDate,
      maxDate,
      disabledDates,
      onChange: this.handleCalendarChange,
      onClose: this.closeDropdown,
      showToday,
      className: 'date-picker-calendar'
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
      <div className="date-picker-calendar">
        <div className="calendar-header">
          <div className="calendar-title">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </div>
          
          <div className="calendar-navigation">
            <button
              className="calendar-nav-button"
              onClick={() => {
                // Navigate to previous month
                const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
                this.setState({ value: Array.isArray(value) ? [newDate, value[1]] : newDate });
              }}
            >
              ‹
            </button>
            
            <button
              className="calendar-nav-button"
              onClick={() => {
                // Navigate to next month
                const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
                this.setState({ value: Array.isArray(value) ? [newDate, value[1]] : newDate });
              }}
            >
              ›
            </button>
          </div>
        </div>
        
        <div className="calendar-weekdays">
          {weekdayNames.map(day => (
            <div key={day} className="calendar-weekday">
              {day}
            </div>
          ))}
        </div>
        
        <div className="calendar-days">
          {days.map((date, index) => {
            const isCurrentMonth = date.getMonth() === currentDate.getMonth();
            const isToday = this.isToday(date);
            const isSelected = this.isSelected(date);
            const isInRange = this.isInRange(date);
            const isRangeStart = this.isRangeStart(date);
            const isRangeEnd = this.isRangeEnd(date);

            return (
              <button
                key={index}
                className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${!isCurrentMonth ? 'other-month' : ''} ${isInRange ? 'in-range' : ''} ${isRangeStart ? 'range-start' : ''} ${isRangeEnd ? 'range-end' : ''}`}
                onClick={() => this.handleCalendarChange(date)}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
        
        {showToday && (
          <div className="calendar-footer">
            <button
              className="calendar-today-button"
              onClick={() => this.handleCalendarChange(new Date())}
            >
              Today
            </button>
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
      <div className="date-picker-loading">
        <div className="date-picker-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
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
          🚨 DatePicker Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      selection = 'single',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isOpen } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const datePickerStyles = createDatePickerStyles(theme, {
      variant,
      size,
      selection,
      bordered,
      disabled,
      loading,
      showClear: this.props.showClear,
      showToday: this.props.showToday,
      showTime: this.props.showTime,
      showIcon: this.props.showIcon,
      isOpen
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createDatePickerAnimations();

    return (
      <div
        className={css`${datePickerStyles} ${responsiveStyles} ${animations}`}
        ref={this.dropdownRef}
        role="group"
        aria-label={ariaLabel || 'Date Picker'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {this.renderInput()}
        
        <div className="date-picker-dropdown">
          {this.renderCalendar()}
        </div>
      </div>
    );
  }
}

export default DatePicker;
