import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';
import FormFieldGroup from '../FormFieldGroup';
import type { IFormFieldGroupProps } from '../FormFieldGroup/interfaces/IFormFieldGroup';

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
 * TimePicker - Time selection with validation
 * 
 * This molecule component provides a comprehensive time picker with hours, minutes,
 * seconds, and period selection, along with validation and accessibility support.
 */
class TimePicker extends PureComponent<ITimePickerProps, ITimePickerState> {
  private containerRef = React.createRef<HTMLDivElement>();

  constructor(props: ITimePickerProps) {
    super(props);
    
    this.state = {
      isFocused: false,
      isHovered: false,
      isOpen: false,
      activeSelector: null,
      selectedTime: {
        hours: props.value?.hours || 0,
        minutes: props.value?.minutes || 0,
        seconds: props.value?.seconds || 0,
        period: props.value?.period || 'AM'
      },
      validationError: null,
      isValid: true,
      hasBeenValidated: false
    };
  }

  /**
   * Generate hours array
   */
  private generateHours = (): number[] => {
    const { format = '24h' } = this.props;
    
    if (format === '12h') {
      return Array.from({ length: 12 }, (_, i) => i + 1);
    }
    
    return Array.from({ length: 24 }, (_, i) => i);
  };

  /**
   * Generate minutes array
   */
  private generateMinutes = (): number[] => {
    const { minuteStep = 1 } = this.props;
    
    const minutes = [];
    for (let i = 0; i < 60; i += minuteStep) {
      minutes.push(i);
    }
    
    return minutes;
  };

  /**
   * Generate seconds array
   */
  private generateSeconds = (): number[] => {
    const { secondStep = 1 } = this.props;
    
    const seconds = [];
    for (let i = 0; i < 60; i += secondStep) {
      seconds.push(i);
    }
    
    return seconds;
  };

  /**
   * Validate time value
   */
  private validateTime = (time: ITimeValue): string | null => {
    const { required, minTime, maxTime, showSeconds = false, showPeriod = false } = this.props;
    
    if (required && (!time.hours && !time.minutes && (!showSeconds || !time.seconds))) {
      return 'Time is required';
    }
    
    // Validate hours
    if (time.hours < 0 || time.hours > 23) {
      return 'Hours must be between 0 and 23';
    }
    
    // Validate minutes
    if (time.minutes < 0 || time.minutes > 59) {
      return 'Minutes must be between 0 and 59';
    }
    
    // Validate seconds
    if (showSeconds && (time.seconds < 0 || time.seconds > 59)) {
      return 'Seconds must be between 0 and 59';
    }
    
    // Validate minimum time
    if (minTime) {
      const currentTime = time.hours * 3600 + time.minutes * 60 + (time.seconds || 0);
      const minTimeValue = minTime.hours * 3600 + minTime.minutes * 60 + (minTime.seconds || 0);
      if (currentTime < minTimeValue) {
        return 'Time is before minimum allowed time';
      }
    }
    
    // Validate maximum time
    if (maxTime) {
      const currentTime = time.hours * 3600 + time.minutes * 60 + (time.seconds || 0);
      const maxTimeValue = maxTime.hours * 3600 + maxTime.minutes * 60 + (maxTime.seconds || 0);
      if (currentTime > maxTimeValue) {
        return 'Time is after maximum allowed time';
      }
    }
    
    return null;
  };

  /**
   * Handle hours change
   */
  private handleHoursChange = (hours: number): void => {
    const { onChange } = this.props;
    const { selectedTime } = this.state;
    
    const newTime: ITimeValue = {
      ...selectedTime,
      hours
    };
    
    this.setState({ 
      selectedTime: newTime,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newTime);
    }
  };

  /**
   * Handle minutes change
   */
  private handleMinutesChange = (minutes: number): void => {
    const { onChange } = this.props;
    const { selectedTime } = this.state;
    
    const newTime: ITimeValue = {
      ...selectedTime,
      minutes
    };
    
    this.setState({ 
      selectedTime: newTime,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newTime);
    }
  };

  /**
   * Handle seconds change
   */
  private handleSecondsChange = (seconds: number): void => {
    const { onChange } = this.props;
    const { selectedTime } = this.state;
    
    const newTime: ITimeValue = {
      ...selectedTime,
      seconds
    };
    
    this.setState({ 
      selectedTime: newTime,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newTime);
    }
  };

  /**
   * Handle period change
   */
  private handlePeriodChange = (period: 'AM' | 'PM'): void => {
    const { onChange } = this.props;
    const { selectedTime } = this.state;
    
    const newTime: ITimeValue = {
      ...selectedTime,
      period
    };
    
    this.setState({ 
      selectedTime: newTime,
      hasBeenValidated: false 
    });
    
    if (onChange) {
      onChange(newTime);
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
    
    // Close dropdown after a short delay
    setTimeout(() => {
      this.setState({ isOpen: false, activeSelector: null });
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
   * Handle toggle dropdown
   */
  private handleToggle = (): void => {
    const { disabled } = this.props;
    
    if (disabled) return;
    
    this.setState(prevState => ({ 
      isOpen: !prevState.isOpen,
      activeSelector: prevState.isOpen ? null : 'hours'
    }));
  };

  /**
   * Handle selector click
   */
  private handleSelectorClick = (selector: 'hours' | 'minutes' | 'seconds' | 'period'): void => {
    this.setState({ activeSelector: selector });
  };

  /**
   * Get CSS styles for container
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, size = 'md', hasError, disabled } = this.props;
    const { isFocused, isHovered } = this.state;
    
    const sizeStyles = {
      sm: { minWidth: '12rem', fontSize: '0.875rem' },
      md: { minWidth: '16rem', fontSize: '1rem' },
      lg: { minWidth: '20rem', fontSize: '1.125rem' }
    };
    
    const styles: React.CSSProperties = {
      position: 'relative',
      minWidth: sizeStyles[size].minWidth,
      fontSize: theme ? getTypography(theme, 'fontSize.md') : sizeStyles[size].fontSize,
      border: theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.300')}` : '1px solid #d0d0d0',
      borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
      backgroundColor: theme ? getColor(theme, 'neutral.white') : '#ffffff',
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      outline: 'none'
    };
    
    if (isFocused) {
      styles.borderColor = theme ? getColor(theme, 'primary.500') : '#2196f3';
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    } else if (isHovered) {
      styles.borderColor = theme ? getColor(theme, 'neutral.400') : '#b0b0b0';
    }
    
    if (hasError) {
      styles.borderColor = theme ? getColor(theme, 'error.500') : '#f44336';
      if (isFocused) {
        styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'error.200') : '#ffcdd2'}`;
      }
    }
    
    if (disabled) {
      styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
      styles.borderColor = theme ? getColor(theme, 'neutral.200') : '#e0e0e0';
      styles.color = theme ? getColor(theme, 'text.tertiary') : '#999999';
      styles.opacity = '0.6';
    }
    
    return styles;
  };

  /**
   * Get CSS styles for time display
   */
  private getTimeDisplayStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const { selectedTime } = this.state;
    
    return {
      padding: theme ? getSpacing(theme, 'sm') : '0.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme ? getColor(theme, 'neutral.50') : '#f8f9fa',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      cursor: 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };
  };

  /**
   * Get CSS styles for dropdown
   */
  private getDropdownStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const { isOpen } = this.state;
    
    return {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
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
   * Get CSS styles for selector section
   */
  private getSelectorStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      display: 'flex',
      padding: theme ? getSpacing(theme, 'sm') : '0.5rem',
      borderBottom: theme ? `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0'
    };
  };

  /**
   * Get CSS styles for selector options
   */
  private getSelectorOptionsStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      display: 'flex',
      flex: 1,
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem'
    };
  };

  /**
   * Get CSS styles for individual selector
   */
  private getIndividualSelectorStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem'
    };
  };

  /**
   * Get CSS styles for option list
   */
  private getOptionListStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      maxHeight: '8rem',
      overflowY: 'auto',
      flex: 1,
      padding: theme ? getSpacing(theme, 'xs') : '0.25rem'
    };
  };

  /**
   * Get CSS styles for option
   */
  private getOptionStyles = (isSelected: boolean): React.CSSProperties => {
    const { theme } = this.props;
    
    return {
      padding: theme ? `${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')}` : '0.25rem 0.5rem',
      borderRadius: theme ? getRadius(theme, 'sm') : '0.25rem',
      backgroundColor: isSelected ? (theme ? getColor(theme, 'primary.100') : '#e3f2fd') : 'transparent',
      color: isSelected ? (theme ? getColor(theme, 'primary.700') : '#1565c0') : (theme ? getColor(theme, 'text.primary') : '#1a1a1a'),
      cursor: 'pointer',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
      fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
      textAlign: 'center',
      minWidth: '2.5rem'
    };
  };

  /**
   * Get accessibility label
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, required } = this.props;
    
    if (ariaLabel) return ariaLabel;
    
    let label = 'Time picker';
    if (required) label += ' (required)';
    
    return label;
  };

  /**
   * Format time for display
   */
  private formatTimeDisplay = (): string => {
    const { selectedTime } = this.state;
    const { format = '24h', showSeconds = false, showPeriod = false } = this.props;
    
    let hours = selectedTime.hours;
    let period = selectedTime.period || 'AM';
    
    // Convert to 12-hour format if needed
    if (format === '12h') {
      period = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
    }
    
    const hoursStr = hours.toString().padStart(2, '0');
    const minutesStr = selectedTime.minutes.toString().padStart(2, '0');
    const secondsStr = selectedTime.seconds.toString().padStart(2, '0');
    
    let timeString = `${hoursStr}:${minutesStr}`;
    if (showSeconds) {
      timeString += `:${secondsStr}`;
    }
    
    if (showPeriod) {
      timeString += ` ${period}`;
    }
    
    return timeString;
  };

  /**
   * Render component
   */
  render(): ReactNode {
    const {
      value,
      theme,
      className,
      format = '24h',
      showSeconds = false,
      showPeriod = false,
      placeholder = 'Select time',
      disabled,
      required,
      hasError,
      minTime,
      maxTime,
      minuteStep = 1,
      secondStep = 1,
      hourRenderer,
      minuteRenderer,
      secondRenderer,
      periodRenderer,
      ariaLabel,
      testId,
      size
    } = this.props;
    
    const { isOpen, selectedTime, activeSelector } = this.state;
    const validationError = this.validateTime(selectedTime);
    
    const hours = this.generateHours();
    const minutes = this.generateMinutes();
    const seconds = showSeconds ? this.generateSeconds() : [];
    const periods = showPeriod ? ['AM', 'PM'] : [];
    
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
        data-testid={testId || 'time-picker'}
      >
        {/* Time Display */}
        <div style={this.getTimeDisplayStyles()} onClick={this.handleToggle}>
          <span style={{ 
            color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
            fontWeight: theme ? getTypography(theme, 'fontWeight.medium') : '500'
          }}>
            {this.formatTimeDisplay()}
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.15s ease-in-out'
            }}
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
        
        {/* Dropdown */}
        {isOpen && (
          <div style={this.getDropdownStyles()}>
            {/* Hours Selector */}
            <div style={this.getSelectorStyles()}>
              <div style={this.getIndividualSelectorStyles()}>
                <div style={{ 
                  color: theme ? getColor(theme, 'text.secondary') : '#666666',
                  fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
                  marginBottom: theme ? getSpacing(theme, 'xs') : '0.25rem'
                }}>
                  Hours
                </div>
                <div style={this.getOptionListStyles()}>
                  {hourRenderer ? (
                    hourRenderer(hours, selectedTime.hours, this.handleHoursChange)
                  ) : (
                    hours.map((hour) => (
                      <div
                        key={hour}
                        style={this.getOptionStyles(hour === selectedTime.hours)}
                        onClick={() => this.handleHoursChange(hour)}
                      >
                        {hour.toString().padStart(2, '0')}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            
            {/* Minutes Selector */}
            <div style={this.getSelectorStyles()}>
              <div style={this.getIndividualSelectorStyles()}>
                <div style={{ 
                  color: theme ? getColor(theme, 'text.secondary') : '#666666',
                  fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
                  marginBottom: theme ? getSpacing(theme, 'xs') : '0.25rem'
                }}>
                  Minutes
                </div>
                <div style={this.getOptionListStyles()}>
                  {minuteRenderer ? (
                    minuteRenderer(minutes, selectedTime.minutes, this.handleMinutesChange)
                  ) : (
                    minutes.map((minute) => (
                      <div
                        key={minute}
                        style={this.getOptionStyles(minute === selectedTime.minutes)}
                        onClick={() => this.handleMinutesChange(minute)}
                      >
                        {minute.toString().padStart(2, '0')}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            
            {/* Seconds Selector */}
            {showSeconds && (
              <div style={this.getSelectorStyles()}>
                <div style={this.getIndividualSelectorStyles()}>
                  <div style={{ 
                    color: theme ? getColor(theme, 'text.secondary') : '#666666',
                    fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
                    marginBottom: theme ? getSpacing(theme, 'xs') : '0.25rem'
                  }}>
                    Seconds
                  </div>
                  <div style={this.getOptionListStyles()}>
                    {secondRenderer ? (
                      secondRenderer(seconds, selectedTime.seconds, this.handleSecondsChange)
                    ) : (
                      seconds.map((second) => (
                        <div
                          key={second}
                          style={this.getOptionStyles(second === selectedTime.seconds)}
                          onClick={() => this.handleSecondsChange(second)}
                        >
                          {second.toString().padStart(2, '0')}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
            
            {/* Period Selector */}
            {showPeriod && (
              <div style={this.getSelectorStyles()}>
                <div style={this.getIndividualSelectorStyles()}>
                  <div style={{ 
                    color: theme ? getColor(theme, 'text.secondary') : '#666666',
                    fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
                    marginBottom: theme ? getSpacing(theme, 'xs') : '0.25rem'
                  }}>
                    Period
                  </div>
                  <div style={this.getOptionListStyles()}>
                    {periodRenderer ? (
                      periodRenderer(periods, selectedTime.period || 'AM', this.handlePeriodChange)
                    ) : (
                      periods.map((period) => (
                        <div
                          key={period}
                          style={this.getOptionStyles(period === (selectedTime.period || 'AM'))}
                          onClick={() => this.handlePeriodChange(period)}
                        >
                          {period}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
}

export default TimePicker;
