/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITimePickerProps, ITimePickerState, ITimePickerInputProps, ITimePickerClockProps, TimePickerPeriod } from './interfaces/ITimePicker';
import {
  createTimePickerStyles,
  createResponsiveStyles,
  createTimePickerAnimations
} from './styles/TimePicker.styles';

/**
 * TimePicker Component
 * 
 * Enterprise-grade time picker component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class TimePicker extends React.PureComponent<ITimePickerProps, ITimePickerState> {
  static defaultProps: Partial<ITimePickerProps> = {
    variant: 'default',
    size: 'md',
    format: '12-hour',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading time picker...',
    showClear: true,
    showSeconds: false,
    showPeriod: true,
    showIcon: true,
    placeholder: 'Select time',
    step: 1,
    ariaLive: 'polite'
  };

  private dropdownRef = React.createRef<HTMLDivElement>();
  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: ITimePickerProps) {
    super(props);
    
    const defaultTime = props.value || props.defaultValue || null;
    this.state = {
      isMounted: false,
      value: defaultTime,
      inputValue: this.formatTime(defaultTime, props.format),
      isOpen: false,
      isFocused: false,
      loading: false,
      period: this.getPeriod(defaultTime)
    };
  }

  /**
   * Component did mount - set up time picker
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('mousedown', this.handleDocumentClick);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ITimePickerProps): void {
    const { value, format } = this.props;
    const { value: stateValue } = this.state;

    if (prevProps.value !== value) {
      this.setState({ 
        value: value || null,
        inputValue: this.formatTime(value || null, format),
        period: this.getPeriod(value || null)
      });
    }

    if (prevProps.format !== format) {
      this.setState({ 
        inputValue: this.formatTime(stateValue, format)
      });
    }
  }

  /**
   * Component will unmount - clean up time picker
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
   * Get period from time
   */
  private getPeriod = (time: Date | null): TimePickerPeriod => {
    if (!time) return 'AM';
    const hours = time.getHours();
    return hours >= 12 ? 'PM' : 'AM';
  };

  /**
   * Format time to string
   */
  private formatTime = (time: Date | null, format?: string | TimePickerFormat): string => {
    if (!time) return '';

    const { formatFunction, showSeconds } = this.props;
    
    if (formatFunction) {
      return formatFunction(time);
    }

    const timeFormat = format || this.props.format;
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    
    let displayHours = hours;
    let period = '';

    if (timeFormat === '12-hour') {
      period = hours >= 12 ? ' PM' : ' AM';
      displayHours = hours % 12 || 12;
    }

    const hoursStr = displayHours.toString().padStart(2, '0');
    const minutesStr = minutes.toString().padStart(2, '0');
    const secondsStr = seconds.toString().padStart(2, '0');

    return `${hoursStr}:${minutesStr}${showSeconds ? ':' + secondsStr : ''}${period}`;
  };

  /**
   * Parse string to time
   */
  private parseTime = (value: string): Date | null => {
    const { parseFunction, format, showSeconds } = this.props;
    
    if (parseFunction) {
      return parseFunction(value);
    }

    const timeFormat = format || this.props.format;
    
    // Parse time string
    const timeRegex = showSeconds 
      ? /(\d{1,2}):(\d{2}):(\d{2})(?:\s*(AM|PM))?/i
      : /(\d{1,2}):(\d{2})(?:\s*(AM|PM))?/i;
    
    const match = value.match(timeRegex);
    if (!match) return null;

    let hours = parseInt(match[1]);
    const minutes = parseInt(match[2]);
    const seconds = showSeconds ? parseInt(match[3]) : 0;
    const period = showSeconds ? match[4] : match[3];

    if (isNaN(hours) || isNaN(minutes) || isNaN(seconds)) return null;
    if (hours < 0 || hours > 23) return null;
    if (minutes < 0 || minutes > 59) return null;
    if (seconds < 0 || seconds > 59) return null;

    // Handle 12-hour format
    if (timeFormat === '12-hour' && period) {
      const periodUpper = period.toUpperCase();
      if (periodUpper === 'PM' && hours < 12) {
        hours += 12;
      } else if (periodUpper === 'AM' && hours === 12) {
        hours = 0;
      }
    }

    const date = new Date();
    date.setHours(hours, minutes, seconds, 0);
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

    const parsedTime = this.parseTime(value);
    if (parsedTime) {
      this.setState({ 
        value: parsedTime,
        period: this.getPeriod(parsedTime)
      });
      onChange?.(parsedTime);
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
      inputValue: '',
      period: 'AM'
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
   * Handle clock time change
   */
  private handleClockChange = (time: Date | null): void => {
    const { onChange, format } = this.props;

    this.setState({ 
      value: time,
      inputValue: this.formatTime(time, format),
      period: this.getPeriod(time)
    });

    onChange?.(time);
    this.closeDropdown();
  };

  /**
   * Handle period change
   */
  private handlePeriodChange = (period: TimePickerPeriod): void => {
    const { value, onChange, format } = this.props;

    if (!value) return;

    const newTime = new Date(value);
    const hours = newTime.getHours();

    if (period === 'AM' && hours >= 12) {
      newTime.setHours(hours - 12);
    } else if (period === 'PM' && hours < 12) {
      newTime.setHours(hours + 12);
    }

    this.setState({ 
      value: newTime,
      inputValue: this.formatTime(newTime, format),
      period
    });

    onChange?.(newTime);
  };

  /**
   * Handle now button
   */
  private handleNow = (): void => {
    const now = new Date();
    this.handleClockChange(now);
  };

  /**
   * Generate clock numbers
   */
  private generateClockNumbers = (): Array<{ value: number; angle: number; x: number; y: number }> => {
    const numbers = [];
    const radius = 80;
    const centerX = 100;
    const centerY = 100;

    for (let i = 1; i <= 12; i++) {
      const angle = (i - 3) * 30; // Start from 12 o'clock
      const radians = (angle * Math.PI) / 180;
      const x = centerX + radius * Math.cos(radians);
      const y = centerY + radius * Math.sin(radians);
      
      numbers.push({ value: i, angle, x, y });
    }

    return numbers;
  };

  /**
   * Render input
   */
  private renderInput = (): ReactNode => {
    const { inputRender, disabled, readonly, placeholder, showClear, showIcon } = this.props;
    const { inputValue, value } = this.state;

    const inputProps: ITimePickerInputProps = {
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
      <div className="time-picker-wrapper">
        <input
          ref={this.inputRef}
          type="text"
          className="time-picker-input"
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
            className="time-picker-clear"
            onClick={this.handleClear}
          >
            ✕
          </button>
        )}
        
        {showIcon && (
          <button
            type="button"
            className="time-picker-icon"
            onClick={this.handleIconClick}
          >
            🕐
          </button>
        )}
      </div>
    );
  };

  /**
   * Render clock
   */
  private renderClock = (): ReactNode => {
    const { clockRender, format, showSeconds, showPeriod, minTime, maxTime, step } = this.props;
    const { value, period } = this.state;

    const clockProps: ITimePickerClockProps = {
      value,
      format: format || '12-hour',
      showSeconds,
      showPeriod,
      minTime,
      maxTime,
      step,
      onChange: this.handleClockChange,
      onClose: this.closeDropdown,
      className: 'time-picker-clock'
    };

    if (clockRender) {
      return clockRender(clockProps);
    }

    const numbers = this.generateClockNumbers();
    const currentTime = value || new Date();
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const seconds = currentTime.getSeconds();

    let displayHours = hours;
    if (format === '12-hour') {
      displayHours = hours % 12 || 12;
    }

    const hourAngle = (displayHours % 12) * 30 + (minutes / 60) * 30;
    const minuteAngle = minutes * 6 + (seconds / 60) * 6;
    const secondAngle = seconds * 6;

    return (
      <div className="time-picker-clock">
        <div className="clock-header">
          <div className="clock-title">
            Select Time
          </div>
        </div>
        
        <div className="clock-face">
          <div className="clock-center" />
          
          <div
            className="clock-hand"
            style={{ transform: `translate(-50%, -100%) rotate(${hourAngle}deg)` }}
          />
          
          <div
            className="clock-hand"
            style={{ 
              transform: `translate(-50%, -100%) rotate(${minuteAngle}deg)`,
              height: '60px',
              width: '3px'
            }}
          />
          
          {showSeconds && (
            <div
              className="clock-hand"
              style={{ 
                transform: `translate(-50%, -100%) rotate(${secondAngle}deg)`,
                height: '70px',
                width: '1px',
                background: theme.colors.semantic.error
              }}
            />
          )}
          
          {numbers.map(({ value: num, x, y }) => (
            <div
              key={num}
              className={`clock-number ${displayHours === num ? 'selected' : ''}`}
              style={{
                position: 'absolute',
                left: `${x}px`,
                top: `${y}px`,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => {
                const newTime = new Date();
                if (format === '12-hour') {
                  const adjustedHours = period === 'PM' && num < 12 ? num + 12 : num;
                  newTime.setHours(adjustedHours, minutes, seconds, 0);
                } else {
                  newTime.setHours(num, minutes, seconds, 0);
                }
                this.handleClockChange(newTime);
              }}
            >
              {num}
            </div>
          ))}
        </div>
        
        <div className="clock-controls">
          <input
            type="number"
            className="clock-input"
            value={displayHours}
            min={format === '12-hour' ? 1 : 0}
            max={format === '12-hour' ? 12 : 23}
            onChange={(e) => {
              const newHours = parseInt(e.target.value);
              if (!isNaN(newHours)) {
                const newTime = new Date();
                if (format === '12-hour') {
                  const adjustedHours = period === 'PM' && newHours < 12 ? newHours + 12 : newHours;
                  newTime.setHours(adjustedHours, minutes, seconds, 0);
                } else {
                  newTime.setHours(newHours, minutes, seconds, 0);
                }
                this.handleClockChange(newTime);
              }
            }}
          />
          
          <span className="clock-separator">:</span>
          
          <input
            type="number"
            className="clock-input"
            value={minutes}
            min={0}
            max={59}
            onChange={(e) => {
              const newMinutes = parseInt(e.target.value);
              if (!isNaN(newMinutes)) {
                const newTime = new Date();
                newTime.setHours(hours, newMinutes, seconds, 0);
                this.handleClockChange(newTime);
              }
            }}
          />
          
          {showSeconds && (
            <>
              <span className="clock-separator">:</span>
              
              <input
                type="number"
                className="clock-input"
                value={seconds}
                min={0}
                max={59}
                onChange={(e) => {
                  const newSeconds = parseInt(e.target.value);
                  if (!isNaN(newSeconds)) {
                    const newTime = new Date();
                    newTime.setHours(hours, minutes, newSeconds, 0);
                    this.handleClockChange(newTime);
                  }
                }}
              />
            </>
          )}
          
          {showPeriod && format === '12-hour' && (
            <div className="clock-period">
              <button
                className={`period-button ${period === 'AM' ? 'active' : ''}`}
                onClick={() => this.handlePeriodChange('AM')}
              >
                AM
              </button>
              <button
                className={`period-button ${period === 'PM' ? 'active' : ''}`}
                onClick={() => this.handlePeriodChange('PM')}
              >
                PM
              </button>
            </div>
          )}
        </div>
        
        <div className="clock-footer">
          <button
            className="clock-now-button"
            onClick={this.handleNow}
          >
            Now
          </button>
        </div>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="time-picker-loading">
        <div className="time-picker-spinner">⏳</div>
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
          🚨 TimePicker Error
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
      format = '12-hour',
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

    const timePickerStyles = createTimePickerStyles(theme, {
      variant,
      size,
      format,
      bordered,
      disabled,
      loading,
      showClear: this.props.showClear,
      showSeconds: this.props.showSeconds,
      showPeriod: this.props.showPeriod,
      showIcon: this.props.showIcon,
      isOpen
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createTimePickerAnimations();

    return (
      <div
        className={css`${timePickerStyles} ${responsiveStyles} ${animations}`}
        ref={this.dropdownRef}
        role="group"
        aria-label={ariaLabel || 'Time Picker'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {this.renderInput()}
        
        <div className="time-picker-dropdown">
          {this.renderClock()}
        </div>
      </div>
    );
  }
}

export default TimePicker;
