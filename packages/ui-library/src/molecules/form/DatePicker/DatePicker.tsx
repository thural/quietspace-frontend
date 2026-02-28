import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';
import FormFieldGroup from '../FormFieldGroup';
import DateInput from '../../../atoms/calendar/DateInput/DateInput';
import CalendarGrid from '../../../atoms/calendar/CalendarGrid/CalendarGrid';
import CalendarHeader from '../../../atoms/calendar/CalendarHeader/CalendarHeader';
import type { IFormFieldGroupProps } from '../FormFieldGroup/interfaces/IFormFieldGroup';
import type { IDateInputProps } from '../../../atoms/calendar/DateInput/interfaces/IDateInput';
import type { ICalendarGridProps } from '../../../atoms/calendar/CalendarGrid/interfaces/ICalendarGrid';
import type { ICalendarHeaderProps } from '../../../atoms/calendar/CalendarHeader/interfaces/ICalendarHeader';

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
 * Date picker mode
 */
export type DatePickerMode = 'single' | 'range' | 'multiple';

/**
 * Interface for DatePicker component props
 */
export interface IDatePickerProps {
  /** Selected date(s) */
  value?: Date | Date[] | IDateRange;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: Date | Date[] | IDateRange) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Date picker mode */
  mode?: DatePickerMode;
  /** Date placeholder */
  placeholder?: string;
  /** Whether date picker is disabled */
  disabled?: boolean;
  /** Whether date picker is required */
  required?: boolean;
  /** Whether date picker is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Whether to allow same day selection in range mode */
  allowSameDay?: boolean;
  /** Date format */
  dateFormat?: string;
  /** Custom date formatter */
  dateFormatter?: (date: Date) => string;
  /** Custom range formatter */
  rangeFormatter?: (range: IDateRange) => string;
  /** Maximum number of selected dates in multiple mode */
  maxSelected?: number;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Component name */
  name?: string;
  /** Component ID */
  id?: string;
  /** Custom date input renderer */
  dateRenderer?: (props: IDateInputProps) => ReactNode;
  /** Custom calendar renderer */
  calendarRenderer?: (props: ICalendarGridProps) => ReactNode;
  /** Custom header renderer */
  headerRenderer?: (props: ICalendarHeaderProps) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for DatePicker component state
 */
export interface IDatePickerState {
  isOpen: boolean;
  isFocused: boolean;
  isHovered: boolean;
  selectedValue: Date | Date[] | IDateRange;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * DatePicker - Enhanced date picker with ranges
 * 
 * This molecule component provides a comprehensive date picker supporting single date,
 * date range, and multiple date selection modes with calendar integration.
 */
class DatePicker extends PureComponent<IDatePickerProps, IDatePickerState> {
  private containerRef = React.createRef<HTMLDivElement>();
  private dateInputRef = React.createRef<HTMLInputElement>();

  constructor(props: IDatePickerProps) {
    super(props);
    
    this.state = {
      isOpen: false,
      isFocused: false,
      isHovered: false,
      selectedValue: props.value || (props.mode === 'range' ? { startDate: null, endDate: null } : 
                    props.mode === 'multiple' ? [] : null),
      validationError: null,
      isValid: true,
      hasBeenValidated: false
    };
  }

  /**
   * Validate date value
   */
  private validateDateValue = (value: Date | Date[] | IDateRange): string | null => {
    const { required, minDate, maxDate, mode = 'single', allowSameDay = false } = this.props;
    
    if (required) {
      if (mode === 'single' && !value) {
        return 'Date is required';
      }
      if (mode === 'range' && value && typeof value === 'object' && 'startDate' in value && !value.startDate && !value.endDate) {
        return 'Date range is required';
      }
      if (mode === 'multiple' && Array.isArray(value) && value.length === 0) {
        return 'At least one date must be selected';
      }
    }
    
    if (mode === 'range' && value && typeof value === 'object' && 'startDate' in value) {
      const range = value as IDateRange;
      if (range.startDate && range.endDate && range.startDate > range.endDate) {
        return 'Start date must be before end date';
      }
      if (!allowSameDay && range.startDate && range.endDate && range.startDate.getTime() === range.endDate.getTime()) {
        return 'Start and end dates must be different';
      }
    }
    
    // Validate minimum date
    if (minDate) {
      if (mode === 'single' && value && value < minDate) {
        return 'Date is before minimum allowed date';
      }
      if (mode === 'range' && value && typeof value === 'object' && 'startDate' in value) {
        const range = value as IDateRange;
        if (range.startDate && range.startDate < minDate) {
          return 'Start date is before minimum allowed date';
        }
        if (range.endDate && range.endDate < minDate) {
          return 'End date is before minimum allowed date';
        }
      }
      if (mode === 'multiple' && Array.isArray(value)) {
        if (value.some(date => date < minDate)) {
          return 'Selected dates cannot be before minimum allowed date';
        }
      }
    }
    
    // Validate maximum date
    if (maxDate) {
      if (mode === 'single' && value && value > maxDate) {
        return 'Date is after maximum allowed date';
      }
      if (mode === 'range' && value && typeof value === 'object' && 'startDate' in value) {
        const range = value as IDateRange;
        if (range.startDate && range.startDate > maxDate) {
          return 'Start date is after maximum allowed date';
        }
        if (range.endDate && range.endDate > maxDate) {
          return 'End date is after maximum allowed date';
        }
      }
      if (mode === 'multiple' && Array.isArray(value)) {
        if (value.some(date => date > maxDate)) {
          return 'Selected dates cannot be after maximum allowed date';
        }
      }
    }
    
    return null;
  };

  /**
   * Handle date change
   */
  private handleDateChange = (date: Date | null): void => {
    const { onChange, mode = 'single' } = this.props;
    
    let newValue: Date | Date[] | IDateRange;
    
    if (mode === 'single') {
      newValue = date;
    } else if (mode === 'range') {
      const currentRange = this.state.selectedValue as IDateRange;
      newValue = {
        startDate: date || currentRange.startDate,
        endDate: currentRange.endDate
      };
    } else if (mode === 'multiple') {
      const currentDates = (this.state.selectedValue as Date[]) || [];
      if (date) {
        // Add date if not already selected
        if (!currentDates.some(d => d.getTime() === date.getTime())) {
          newValue = [...currentDates, date];
        } else {
          newValue = currentDates.filter(d => d.getTime() !== date.getTime());
        }
      } else {
        newValue = currentDates;
      }
    }
    
    this.setState({ 
      selectedValue: newValue,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newValue);
    }
  };

  /**
   * Handle calendar date selection
   */
  private handleCalendarSelect = (date: Date): void => {
    const { mode = 'single' } = this.props;
    
    if (mode === 'single') {
      this.handleDateChange(date);
    } else if (mode === 'range') {
      const currentRange = this.state.selectedValue as IDateRange;
      if (!currentRange.startDate) {
        this.handleDateChange({ startDate: date, endDate: currentRange.endDate });
      } else if (!currentRange.endDate) {
        this.handleDateChange({ startDate: currentRange.startDate, endDate: date });
      } else {
        // Start new range
        this.handleDateChange({ startDate: date, endDate: null });
      }
    } else if (mode === 'multiple') {
      this.handleDateChange(date);
    }
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { onChange, mode = 'single' } = this.props;
    
    let newValue: Date | Date[] | IDateRange;
    
    if (mode === 'single') {
      newValue = null;
    } else if (mode === 'range') {
      newValue = { startDate: null, endDate: null };
    } else if (mode === 'multiple') {
      newValue = [];
    }
    
    this.setState({ 
      selectedValue: newValue,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newValue);
    }
  };

  /**
   * Handle container focus
   */
  private handleContainerFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    const { onFocus } = this.props;
    
    this.setState({ isFocused: true, isOpen: true });
    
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
    
    // Close calendar after a short delay
    setTimeout(() => {
      this.setState({ isOpen: false });
    }, 200);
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
   * Get CSS styles for calendar container
   */
  private getCalendarStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const { isOpen } = this.state;
    
    return {
      position: 'absolute',
      top: '100%',
      left: 0,
      zIndex: 1000,
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      border: theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
      borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
      boxShadow: theme ? `0 4px 6px -1px ${getColor(theme, 'neutral.300')}` : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      opacity: isOpen ? 1 : 0,
      visibility: isOpen ? 'visible' : 'hidden',
      transform: isOpen ? 'translateY(0)' : 'translateY(-0.5rem)',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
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
    const { ariaLabel, required, mode = 'single' } = this.props;
    
    if (ariaLabel) return ariaLabel;
    
    let label = 'Date picker';
    if (required) label += ' (required)';
    if (mode === 'range') label += ' (range mode)';
    if (mode === 'multiple') label += ' (multiple selection)';
    
    return label;
  };

  /**
   * Get selected dates for calendar
   */
  private getSelectedDates = (): Date[] => {
    const { mode = 'single' } = this.props;
    const { selectedValue } = this.state;
    
    if (mode === 'single') {
      return selectedValue ? [selectedValue as Date] : [];
    } else if (mode === 'range') {
      const range = selectedValue as IDateRange;
      return [range.startDate, range.endDate].filter(Boolean) as Date[];
    } else if (mode === 'multiple') {
      return selectedValue as Date[];
    }
    
    return [];
  };

  /**
   * Render component
   */
  render(): ReactNode {
    const {
      value,
      theme,
      className,
      mode = 'single',
      placeholder = 'Select date',
      disabled,
      required,
      hasError,
      minDate,
      maxDate,
      showCalendar = true,
      clearable = false,
      allowSameDay = false,
      dateFormat,
      dateFormatter,
      rangeFormatter,
      maxSelected,
      dateRenderer,
      calendarRenderer,
      headerRenderer,
      ariaLabel,
      testId,
      size
    } = this.props;
    
    const { isOpen, selectedValue } = this.state;
    const validationError = this.validateDateValue(selectedValue);
    const selectedDates = this.getSelectedDates();
    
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
        data-testid={testId || 'date-picker'}
      >
        {/* Date Input */}
        {dateRenderer ? (
          dateRenderer({
            value: mode === 'single' ? selectedValue as Date : null,
            onChange: this.handleDateChange,
            placeholder,
            disabled,
            theme,
            dateFormat,
            dateFormatter
          })
        ) : (
          <DateInput
            ref={this.dateInputRef}
            value={mode === 'single' ? selectedValue as Date : null}
            onChange={this.handleDateChange}
            placeholder={placeholder}
            disabled={disabled}
            theme={theme}
            dateFormat={dateFormat}
            dateFormatter={dateFormatter}
            size={size}
          />
        )}
        
        {/* Calendar */}
        {showCalendar && isOpen && (
          <div style={this.getCalendarStyles()}>
            {headerRenderer ? (
              headerRenderer({
                currentMonth: selectedDates[0] || new Date(),
                onNavigate: () => {},
                theme
              })
            ) : (
              <CalendarHeader
                currentMonth={selectedDates[0] || new Date()}
                onNavigate={() => {}}
                theme={theme}
              />
            )}
            
            {calendarRenderer ? (
              calendarRenderer({
                selectedDates,
                onDateSelect: this.handleCalendarSelect,
                minDate,
                maxDate,
                theme
              })
            ) : (
              <CalendarGrid
                selectedDates={selectedDates}
                onDateSelect={this.handleCalendarSelect}
                minDate,
                maxDate,
                theme={theme}
              />
            )}
          </div>
        )}
        
        {/* Clear Button */}
        {clearable && selectedValue && (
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

export default DatePicker;
