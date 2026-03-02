/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { Container, Button, Input, Text } from '../../atoms';
import type { IDateTimePickerProps, IDateTimePickerState } from './interfaces/IDateTimePicker';

/**
 * DateTimePicker Composed Component
 * 
 * Enterprise-grade date time picker component with atomic composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Atomic Composition
 */
class DateTimePickerComposed extends React.PureComponent<IDateTimePickerProps, IDateTimePickerState> {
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

  constructor(props: IDateTimePickerProps) {
    super(props);
    this.state = {
      isMounted: false,
      value: props.value || null,
      inputValue: this.formatDateTimeValue(props.value),
      isOpen: false,
      isFocused: false,
      loading: false,
      activeTab: 'date'
    };
  }

  componentDidMount(): void {
    this.setState({ isMounted: true });

    // Add click outside listener
    document.addEventListener('mousedown', this.handleClickOutside);
  }

  componentWillUnmount(): void {
    document.removeEventListener('mousedown', this.handleClickOutside);
  }

  private handleClickOutside = (event: MouseEvent): void => {
    if (this.dropdownRef.current && !this.dropdownRef.current.contains(event.target as Node)) {
      this.setState({ isOpen: false });
    }
  };

  private formatDateTimeValue = (value: Date | [Date, Date] | null | undefined): string => {
    if (!value) return '';

    const { format = 'MM/DD/YYYY HH:mm' } = this.props;

    // Handle single date or range
    const date = Array.isArray(value) ? value[0] : value;
    if (!date) return '';

    // Simple date formatting (in real implementation, use date-fns or similar)
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return format
      .replace('YYYY', String(year))
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes);
  };

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const value = (event.target as HTMLInputElement).value;
    this.setState({ inputValue: value });

    // Parse date from input (simplified)
    if (value) {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        this.setState({ value: date });
        this.props.onChange?.(date);
      }
    }
  };

  private handleInputFocus = (): void => {
    if (!this.props.disabled) {
      this.setState({ isOpen: true, isFocused: true });
    }
  };

  private handleInputBlur = (): void => {
    this.setState({ isFocused: false });
  };

  private handleTabChange = (tab: 'date' | 'time'): void => {
    this.setState({ activeTab: tab });
  };

  private handleDateSelect = (date: Date): void => {
    this.setState({
      value: date,
      inputValue: this.formatDateTimeValue(date)
    });
    this.props.onChange?.(date);
  };

  private handleTimeSelect = (time: Date): void => {
    this.setState({
      value: time,
      inputValue: this.formatDateTimeValue(time)
    });
    this.props.onChange?.(time);
  };

  private handleClear = (): void => {
    this.setState({
      value: null,
      inputValue: ''
    });
    this.props.onChange?.(null);
  };

  private renderCalendar = (): ReactNode => {
    const { value } = this.state;
    const { theme } = this.props;

    const selectedDate = Array.isArray(value) ? value[0] : value;

    return (
      <Container
        className="datetime-picker-calendar"
        style={{
          padding: '16px',
          backgroundColor: theme?.colors?.background?.primary || '#ffffff',
          border: `1px solid ${theme?.colors?.border?.primary || '#e0e0e0'}`,
          borderRadius: theme?.radius?.md || '8px'
        }}
      >
        <Text variant="body2" style={{ marginBottom: '12px' }}>
          Calendar Component (Placeholder)
        </Text>
        <Text variant="caption">
          Selected: {selectedDate ? selectedDate.toLocaleDateString() : 'None'}
        </Text>
      </Container>
    );
  };

  private renderTimePicker = (): ReactNode => {
    const { value } = this.state;
    const { theme } = this.props;

    const selectedTime = Array.isArray(value) ? value[0] : value;

    return (
      <Container
        className="datetime-picker-time"
        style={{
          padding: '16px',
          backgroundColor: theme?.colors?.background?.primary || '#ffffff',
          border: `1px solid ${theme?.colors?.border?.primary || '#e0e0e0'}`,
          borderRadius: theme?.radius?.md || '8px'
        }}
      >
        <Text variant="body2" style={{ marginBottom: '12px' }}>
          Time Picker Component (Placeholder)
        </Text>
        <Text variant="caption">
          Selected: {selectedTime ? selectedTime.toLocaleTimeString() : 'None'}
        </Text>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      disabled = false,
      readonly = false,
      loading = false,
      showTime = true,
      showClear = true,
      placeholder = 'Select date and time',
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isOpen, activeTab, inputValue } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return (
        <Container
          className="datetime-picker-loading"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '32px',
            backgroundColor: theme?.colors?.background?.primary || '#ffffff'
          }}
        >
          <Text variant="body2">Loading date time picker...</Text>
        </Container>
      );
    }

    return (
      <Container
        className={`datetime-picker-composed ${className || ''}`}
        testId={testId}
        id={id}
        style={{
          position: 'relative',
          width: '100%'
        }}
      >
        {/* Input Field */}
        <Input
          theme={theme || {} as ThemeTokens}
          value={inputValue}
          onChange={this.handleInputChange}
          onFocus={this.handleInputFocus}
          onBlur={this.handleInputBlur}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readonly}
          variant="default"
          size={size}
          style={{
            width: '100%'
          }}
        />

        {/* Clear Button */}
        {showClear && inputValue && (
          <Button
            theme={theme || {} as ThemeTokens}
            variant="ghost"
            size="sm"
            onClick={this.handleClear}
            style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          >
            ✕
          </Button>
        )}

        {/* Dropdown */}
        {isOpen && (
          <Container
            ref={this.dropdownRef}
            className="datetime-picker-dropdown"
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              zIndex: 1000,
              backgroundColor: theme?.colors?.background?.primary || '#ffffff',
              border: `1px solid ${theme?.colors?.border?.primary || '#e0e0e0'}`,
              borderRadius: theme?.radius?.md || '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              marginTop: '4px'
            }}
          >
            {/* Tabs */}
            {showTime && (
              <Container
                className="datetime-picker-tabs"
                style={{
                  display: 'flex',
                  borderBottom: `1px solid ${theme?.colors?.border?.primary || '#e0e0e0'}`
                }}
              >
                <Button
                  theme={theme || {} as ThemeTokens}
                  variant={activeTab === 'date' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => this.handleTabChange('date')}
                  style={{
                    borderRadius: 0,
                    borderBottom: activeTab === 'date' ? `2px solid ${theme?.colors?.brand?.[500] || '#007bff'}` : 'none'
                  }}
                >
                  Date
                </Button>
                <Button
                  theme={theme || {} as ThemeTokens}
                  variant={activeTab === 'time' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => this.handleTabChange('time')}
                  style={{
                    borderRadius: 0,
                    borderBottom: activeTab === 'time' ? `2px solid ${theme?.colors?.brand?.[500] || '#007bff'}` : 'none'
                  }}
                >
                  Time
                </Button>
              </Container>
            )}

            {/* Content */}
            <Container
              className="datetime-picker-content"
              style={{
                padding: '16px'
              }}
            >
              {this.renderCalendar()}
              {showTime && this.renderTimePicker()}
            </Container>
          </Container>
        )}
      </Container>
    );
  }
}

export default DateTimePickerComposed;
