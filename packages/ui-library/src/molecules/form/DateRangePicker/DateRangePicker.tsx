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
 * Date range preset interface
 */
export interface IDateRangePreset {
  /** Preset identifier */
  id: string;
  /** Preset label */
  label: string;
  /** Preset date range */
  range: IDateRange;
  /** Whether preset is disabled */
  disabled?: boolean;
}

/**
 * Interface for DateRangePicker component props
 */
export interface IDateRangePickerProps {
  /** Selected date range */
  value?: IDateRange;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (range: IDateRange) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
  /** Start date placeholder */
  startDatePlaceholder?: string;
  /** End date placeholder */
  endDatePlaceholder?: string;
  /** Whether date range picker is disabled */
  disabled?: boolean;
  /** Whether date range picker is required */
  required?: boolean;
  /** Whether date range picker is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Whether to show calendar */
  showCalendar?: boolean;
  /** Whether to show presets */
  showPresets?: boolean;
  /** Available date range presets */
  presets?: IDateRangePreset[];
  /** Whether to allow same day selection */
  allowSameDay?: boolean;
  /** Whether to show clear button */
  clearable?: boolean;
  /** Date format */
  dateFormat?: string;
  /** Custom date formatter */
  dateFormatter?: (date: Date) => string;
  /** Custom range formatter */
  rangeFormatter?: (range: IDateRange) => string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Component name */
  name?: string;
  /** Component ID */
  id?: string;
  /** Custom start date input renderer */
  startDateRenderer?: (props: IDateInputProps) => ReactNode;
  /** Custom end date input renderer */
  endDateRenderer?: (props: IDateInputProps) => ReactNode;
  /** Custom calendar renderer */
  calendarRenderer?: (props: ICalendarGridProps) => ReactNode;
  /** Custom header renderer */
  headerRenderer?: (props: ICalendarHeaderProps) => ReactNode;
  /** Custom preset renderer */
  presetRenderer?: (presets: IDateRangePreset[], onSelect: (preset: IDateRangePreset) => void) => ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for DateRangePicker component state
 */
export interface IDateRangePickerState {
  isOpen: boolean;
  isFocused: boolean;
  isHovered: boolean;
  activeInput: 'start' | 'end' | null;
  selectedRange: IDateRange;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * DateRangePicker - Date range selection with calendar integration
 * 
 * This molecule component combines date inputs with a calendar grid for
 * intuitive date range selection with comprehensive validation.
 */
class DateRangePicker extends PureComponent<IDateRangePickerProps, IDateRangePickerState> {
  private containerRef = React.createRef<HTMLDivElement>();
  private startDateInputRef = React.createRef<HTMLInputElement>();
  private endDateInputRef = React.createRef<HTMLInputElement>();

  constructor(props: IDateRangePickerProps) {
    super(props);
    
    this.state = {
      isOpen: false,
      isFocused: false,
      isHovered: false,
      activeInput: null,
      selectedRange: {
        startDate: props.value?.startDate || null,
        endDate: props.value?.endDate || null
      },
      validationError: null,
      isValid: true,
      hasBeenValidated: false
    };
  }

  /**
   * Validate date range
   */
  private validateDateRange = (range: IDateRange): string | null => {
    const { required, minDate, maxDate, allowSameDay = false } = this.props;
    
    if (required && (!range.startDate && !range.endDate)) {
      return 'Date range is required';
    }
    
    if (range.startDate && range.endDate && range.startDate > range.endDate) {
      return 'Start date must be before end date';
    }
    
    if (!allowSameDay && range.startDate && range.endDate && range.startDate.getTime() === range.endDate.getTime()) {
      return 'Start and end dates must be different';
    }
    
    if (minDate && range.startDate && range.startDate < minDate) {
      return 'Start date is before minimum allowed date';
    }
    
    if (maxDate && range.endDate && range.endDate > maxDate) {
      return 'End date is after maximum allowed date';
    }
    
    return null;
  };

  /**
   * Handle start date change
   */
  private handleStartDateChange = (startDate: Date | null): void => {
    const { onChange, allowSameDay = false } = this.props;
    const { selectedRange } = this.state;
    
    const newRange: IDateRange = {
      startDate,
      endDate: selectedRange.endDate
    };
    
    // Auto-adjust end date if needed
    if (startDate && selectedRange.endDate && startDate > selectedRange.endDate) {
      newRange.endDate = allowSameDay ? startDate : null;
    }
    
    this.setState({ 
      selectedRange: newRange,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newRange);
    }
  };

  /**
   * Handle end date change
   */
  private handleEndDateChange = (endDate: Date | null): void => {
    const { onChange, allowSameDay = false } = this.props;
    const { selectedRange } = this.state;
    
    const newRange: IDateRange = {
      startDate: selectedRange.startDate,
      endDate
    };
    
    // Auto-adjust start date if needed
    if (endDate && selectedRange.startDate && selectedRange.startDate > endDate) {
      newRange.startDate = allowSameDay ? endDate : null;
    }
    
    this.setState({ 
      selectedRange: newRange,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newRange);
    }
  };

  /**
   * Handle calendar date selection
   */
  private handleCalendarSelect = (date: Date): void => {
    const { activeInput, onChange } = this.props;
    const { selectedRange } = this.state;
    
    if (activeInput === 'start') {
      this.handleStartDateChange(date);
    } else if (activeInput === 'end') {
      this.handleEndDateChange(date);
    } else {
      // Auto-assign based on current selection
      if (!selectedRange.startDate) {
        this.handleStartDateChange(date);
      } else {
        this.handleEndDateChange(date);
      }
    }
  };

  /**
   * Handle preset selection
   */
  private handlePresetSelect = (preset: IDateRangePreset): void => {
    const { onChange } = this.props;
    
    this.setState({ 
      selectedRange: preset.range,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(preset.range);
    }
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { onChange } = this.props;
    
    const emptyRange: IDateRange = {
      startDate: null,
      endDate: null
    };
    
    this.setState({ 
      selectedRange: emptyRange,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(emptyRange);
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
      this.setState({ isOpen: false, activeInput: null });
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
   * Get CSS styles for date inputs container
   */
  private getDateInputsStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      display: 'flex',
      gap: theme ? getSpacing(theme, 'sm') : '0.5rem',
      alignItems: 'center',
      flexWrap: 'wrap'
    };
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
   * Get CSS styles for presets container
   */
  private getPresetsStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      display: 'flex',
      flexDirection: 'column',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem',
      padding: theme ? getSpacing(theme, 'sm') : '0.5rem',
      borderRight: theme ? `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0'
    };
  };

  /**
   * Get CSS styles for preset button
   */
  private getPresetButtonStyles = (preset: IDateRangePreset): React.CSSProperties => {
    const { theme } = this.props;
    const { selectedRange } = this.state;
    
    const isSelected = selectedRange.startDate === preset.range.startDate && selectedRange.endDate === preset.range.endDate;
    
    return {
      padding: theme ? `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}` : '0.25rem 0.5rem',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      border: theme ? `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
      backgroundColor: isSelected ? (theme ? getColor(theme, 'primary.100') : '#e3f2fd') : 'transparent',
      color: isSelected ? (theme ? getColor(theme, 'primary.700') : '#1565c0') : (theme ? getColor(theme, 'text.primary') : '#1a1a1a'),
      cursor: preset.disabled ? 'not-allowed' : 'pointer',
      opacity: preset.disabled ? 0.5 : 1,
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
      textAlign: 'left',
      whiteSpace: 'nowrap'
    };
  };

  /**
   * Get accessibility label
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, required } = this.props;
    
    if (ariaLabel) return ariaLabel;
    
    let label = 'Date range picker';
    if (required) label += ' (required)';
    
    return label;
  };

  /**
   * Get formatted range display
   */
  private getRangeDisplay = (): string => {
    const { selectedRange } = this.state;
    const { rangeFormatter } = this.props;
    
    if (rangeFormatter) {
      return rangeFormatter(selectedRange);
    }
    
    if (!selectedRange.startDate && !selectedRange.endDate) {
      return 'Select date range';
    }
    
    const start = selectedRange.startDate?.toLocaleDateString();
    const end = selectedRange.endDate?.toLocaleDateString();
    
    if (start && end) {
      return `${start} - ${end}`;
    }
    
    return start || end || '';
  };

  /**
   * Render component
   */
  render(): ReactNode {
    const {
      value,
      theme,
      className,
      startDatePlaceholder = 'Start date',
      endDatePlaceholder = 'End date',
      disabled,
      required,
      hasError,
      minDate,
      maxDate,
      showCalendar = true,
      showPresets = false,
      presets = [],
      clearable = false,
      dateFormat,
      dateFormatter,
      startDateRenderer,
      endDateRenderer,
      calendarRenderer,
      headerRenderer,
      presetRenderer,
      ariaLabel,
      testId,
      size
    } = this.props;
    
    const { isOpen, selectedRange } = this.state;
    const validationError = this.validateDateRange(selectedRange);
    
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
        data-testid={testId || 'date-range-picker'}
      >
        {/* Date Inputs */}
        <div style={this.getDateInputsStyles()}>
          {startDateRenderer ? (
            startDateRenderer({
              value: selectedRange.startDate,
              onChange: this.handleStartDateChange,
              placeholder: startDatePlaceholder,
              disabled,
              theme,
              dateFormat,
              dateFormatter
            })
          ) : (
            <DateInput
              ref={this.startDateInputRef}
              value={selectedRange.startDate}
              onChange={this.handleStartDateChange}
              onFocus={() => this.setState({ activeInput: 'start' })}
              placeholder={startDatePlaceholder}
              disabled={disabled}
              theme={theme}
              dateFormat={dateFormat}
              dateFormatter={dateFormatter}
              size={size}
            />
          )}
          
          <span style={{ 
            color: theme ? getColor(theme, 'text.secondary') : '#666666',
            margin: '0 0.5rem'
          }}>
            →
          </span>
          
          {endDateRenderer ? (
            endDateRenderer({
              value: selectedRange.endDate,
              onChange: this.handleEndDateChange,
              placeholder: endDatePlaceholder,
              disabled,
              theme,
              dateFormat,
              dateFormatter
            })
          ) : (
            <DateInput
              ref={this.endDateInputRef}
              value={selectedRange.endDate}
              onChange={this.handleEndDateChange}
              onFocus={() => this.setState({ activeInput: 'end' })}
              placeholder={endDatePlaceholder}
              disabled={disabled}
              theme={theme}
              dateFormat={dateFormat}
              dateFormatter={dateFormatter}
              size={size}
            />
          )}
          
          {clearable && (selectedRange.startDate || selectedRange.endDate) && (
            <button
              type="button"
              onClick={this.handleClear}
              style={{
                background: 'none',
                border: 'none',
                color: theme ? getColor(theme, 'text.secondary') : '#666666',
                cursor: 'pointer',
                padding: '0.25rem',
                fontSize: '0.875rem',
                marginLeft: '0.5rem'
              }}
            >
              Clear
            </button>
          )}
        </div>
        
        {/* Range Display */}
        <div style={{
          fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
          color: theme ? getColor(theme, 'text.secondary') : '#666666',
          fontStyle: 'italic',
          marginTop: '0.25rem'
        }}>
          {this.getRangeDisplay()}
        </div>
        
        {/* Presets */}
        {showPresets && presets.length > 0 && (
          <div style={this.getPresetsStyles()}>
            {presetRenderer ? (
              presetRenderer(presets, this.handlePresetSelect)
            ) : (
              presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => this.handlePresetSelect(preset)}
                  style={this.getPresetButtonStyles(preset)}
                  disabled={preset.disabled}
                >
                  {preset.label}
                </button>
              ))
            )}
          </div>
        )}
        
        {/* Calendar */}
        {showCalendar && isOpen && (
          <div style={this.getCalendarStyles()}>
            {headerRenderer ? (
              headerRenderer({
                currentMonth: selectedRange.startDate || new Date(),
                onNavigate: () => {},
                theme
              })
            ) : (
              <CalendarHeader
                currentMonth={selectedRange.startDate || new Date()}
                onNavigate={() => {}}
                theme={theme}
              />
            )}
            
            {calendarRenderer ? (
              calendarRenderer({
                selectedDates: [selectedRange.startDate, selectedRange.endDate].filter(Boolean) as Date[],
                onDateSelect: this.handleCalendarSelect,
                minDate,
                maxDate,
                theme
              })
            ) : (
              <CalendarGrid
                selectedDates={[selectedRange.startDate, selectedRange.endDate].filter(Boolean) as Date[]}
                onDateSelect={this.handleCalendarSelect}
                minDate={minDate}
                maxDate={maxDate}
                theme={theme}
              />
            )}
          </div>
        )}
      </div>
    );
  }
}

export default DateRangePicker;
