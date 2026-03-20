/**
 * DatePicker Native Component
 *
 * React Native + Unistyles implementation of DatePicker component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  Animated,
  Dimensions,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { 
  IDatePickerProps, 
  DatePickerVariant, 
  DatePickerFormat, 
  DatePickerSelection,
  IDatePickerInputProps,
  IDatePickerCalendarProps,
  IDatePickerState 
} from './interfaces/IDatePicker';
import { 
  datePickerNativeStyles, 
  getDatePickerContainerStyles,
  getDatePickerWrapperStyles,
  getDatePickerCalendarContainerStyles,
  getCalendarDayStyles
} from './DatePicker.native.styles';

/**
 * Native DatePicker Component Props
 * Extends IDatePickerProps for React Native platform
 */
export interface IDatePickerNativeProps extends IDatePickerProps {
  // Inherits ALL functionality from IDatePickerProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native DatePicker Component State
 */
interface IDatePickerNativeState extends IBaseComponentState {
  isMounted: boolean;
  value: Date | [Date, Date] | null;
  inputValue: string;
  isOpen: boolean;
  isFocused: boolean;
  loading: boolean;
  currentMonth: Date;
  selectedDate: Date | [Date, Date] | null;
  animatedValue: Animated.Value;
  screenWidth: number;
  screenHeight: number;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
}

/**
 * DatePicker Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class DatePicker extends BaseClassComponent<IDatePickerNativeProps, IDatePickerNativeState> {
  static displayName = 'DatePicker';

  private inputRef = React.createRef<TextInput>();
  private timeoutId: number | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDatePickerNativeState> {
    return {
      isMounted: false,
      value: this.props.value || this.props.defaultValue || null,
      inputValue: this.formatDate(this.props.value || this.props.defaultValue || null),
      isOpen: false,
      isFocused: false,
      loading: this.props.loading || false,
      currentMonth: new Date(),
      selectedDate: this.props.value || this.props.defaultValue || null,
      animatedValue: new Animated.Value(0),
      screenWidth: Dimensions.get('window').width,
      screenHeight: Dimensions.get('window').height,
      hasError: false,
      isValid: true,
      validationTriggered: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    
    const { onAnalytics, name } = this.props;
    
    this.setState({ isMounted: true });

    if (onAnalytics) {
      onAnalytics('datepicker_mount', {
        timestamp: new Date(),
        value: this.state.value,
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateDatePicker(this.state.value);
  }

  /**
   * Component will unmount
   */
  componentWillUnmount(): void {
    this.removeEventListeners();
    this.clearTimeout();
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: IDatePickerNativeProps): void {
    const { value, loading, onValidation, onAnalytics, name } = this.props;
    const { value: prevValue, loading: prevLoading } = prevProps;

    // Update value when prop changes
    if (value !== prevValue) {
      this.setState({
        value: value || null,
        inputValue: this.formatDate(value || null),
        selectedDate: value || null,
      });

      // Track analytics when value changes
      if (onAnalytics) {
        onAnalytics('datepicker_change', {
          timestamp: new Date(),
          value,
          fieldName: name,
          action: 'value_change',
        });
      }
    }

    // Update loading state
    if (loading !== prevLoading) {
      this.setState({ loading: loading || false });
    }

    // Validate when value changes
    if (value !== prevValue && onValidation) {
      this.validateDatePicker(value || null);
    }
  }

  /**
   * Setup event listeners
   */
  private setupEventListeners = (): void => {
    const dimensionsChangeListener = Dimensions.addEventListener('change', this.handleDimensionsChange);
    this.dimensionsChangeListener = dimensionsChangeListener;
  };

  /**
   * Remove event listeners
   */
  private removeEventListeners = (): void => {
    if (this.dimensionsChangeListener) {
      this.dimensionsChangeListener.remove();
    }
  };

  /**
   * Handle dimensions change
   */
  private handleDimensionsChange = ({ window }: { window: { width: number; height: number } }): void => {
    this.setState({
      screenWidth: window.width,
      screenHeight: window.height,
    });
  };

  /**
   * Clear timeout
   */
  private clearTimeout = (): void => {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  };

  /**
   * Format date to string
   */
  private formatDate = (date: Date | [Date, Date] | null): string => {
    if (!date) return '';

    if (Array.isArray(date)) {
      const [start, end] = date;
      if (start && end) {
        return `${this.formatSingleDate(start)} - ${this.formatSingleDate(end)}`;
      }
      return '';
    }

    return this.formatSingleDate(date);
  };

  /**
   * Format single date
   */
  private formatSingleDate = (date: Date): string => {
    const { format = 'MM/DD/YYYY', formatFunction } = this.props;

    if (formatFunction) {
      return formatFunction(date);
    }

    switch (format) {
      case 'DD/MM/YYYY':
        return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
      case 'YYYY-MM-DD':
        return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
      case 'MM-DD-YYYY':
        return `${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}-${date.getFullYear()}`;
      case 'DD-MM-YYYY':
        return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
      default:
        return `${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}/${date.getFullYear()}`;
    }
  };

  /**
   * Validate date picker
   */
  private validateDatePicker = (date: Date | [Date, Date] | null): void => {
    const { onValidation, onFormChange, name } = this.props;

    if (onValidation) {
      const validation = onValidation(date);

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, date);
      }
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (): void => {
    const { disabled, readonly, onFocus, onOpen } = this.props;

    if (disabled || readonly) return;

    this.setState({ isFocused: true, isOpen: true });

    if (onFocus) {
      onFocus({} as any);
    }

    if (onOpen) {
      onOpen();
    }

    // Animate calendar opening
    Animated.timing(this.state.animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });

    if (onBlur) {
      onBlur({} as any);
    }
  };

  /**
   * Handle input change
   */
  private handleInputChange = (text: string): void => {
    this.setState({ inputValue: text });

    // Parse input text to date
    const parsedDate = this.parseDate(text);
    if (parsedDate) {
      this.handleDateChange(parsedDate);
    }
  };

  /**
   * Parse date from string
   */
  private parseDate = (text: string): Date | null => {
    const { format = 'MM/DD/YYYY', parseFunction } = this.props;

    if (parseFunction) {
      return parseFunction(text);
    }

    // Simple parsing for MM/DD/YYYY format
    const parts = text.split('/');
    if (parts.length === 3) {
      const month = parseInt(parts[0], 10);
      const day = parseInt(parts[1], 10);
      const year = parseInt(parts[2], 10);

      if (!isNaN(month) && !isNaN(day) && !isNaN(year)) {
        const date = new Date(year, month - 1, day);
        if (date.getMonth() === month - 1 && date.getDate() === day) {
          return date;
        }
      }
    }

    return null;
  };

  /**
   * Handle date change
   */
  private handleDateChange = (date: Date | [Date, Date] | null): void => {
    const { onChange, onAnalytics, name } = this.props;

    this.setState({
      value: date,
      selectedDate: date,
      inputValue: this.formatDate(date),
    });

    if (onChange) {
      onChange(date);
    }

    if (onAnalytics) {
      onAnalytics('datepicker_select', {
        timestamp: new Date(),
        value: date,
        fieldName: name,
        action: 'date_selected',
      });
    }

    this.validateDatePicker(date);
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { onClear, onAnalytics, name } = this.props;

    this.handleDateChange(null);

    if (onClear) {
      onClear();
    }

    if (onAnalytics) {
      onAnalytics('datepicker_clear', {
        timestamp: new Date(),
        fieldName: name,
        action: 'cleared',
      });
    }
  };

  /**
   * Handle calendar close
   */
  private handleCalendarClose = (): void => {
    const { onClose } = this.props;

    this.setState({ isOpen: false });

    // Animate calendar closing
    Animated.timing(this.state.animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();

    if (onClose) {
      onClose();
    }
  };

  /**
   * Handle month change
   */
  private handleMonthChange = (direction: 'prev' | 'next'): void => {
    const { currentMonth } = this.state;
    const newMonth = new Date(currentMonth);

    if (direction === 'prev') {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }

    this.setState({ currentMonth: newMonth });
  };

  /**
   * Handle day select
   */
  private handleDaySelect = (date: Date): void => {
    const { selection = 'single' } = this.props;
    const { selectedDate } = this.state;

    if (selection === 'range') {
      if (!selectedDate || !(selectedDate instanceof Array)) {
        // Start new range
        this.handleDateChange([date, date]);
      } else {
        const [start, end] = selectedDate;
        if (!end) {
          // End range
          if (date < start) {
            this.handleDateChange([date, start]);
          } else {
            this.handleDateChange([start, date]);
          }
        } else {
          // Start new range
          this.handleDateChange([date, date]);
        }
      }
    } else {
      // Single selection
      this.handleDateChange(date);
      this.handleCalendarClose();
    }
  };

  /**
   * Handle today select
   */
  private handleTodaySelect = (): void => {
    const today = new Date();
    this.handleDaySelect(today);
    this.setState({ currentMonth: today });
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IDatePickerNativeState> {
    return {
      hasError: true,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    this.setState({
      hasError: true,
    });
  }

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { disabled = false } = this.props;
    return getDatePickerContainerStyles(disabled);
  };

  /**
   * Get wrapper styles
   */
  private getWrapperStyles = () => {
    const { 
      size = 'md', 
      variant = 'default', 
      disabled = false,
      readonly = false 
    } = this.props;
    const { isFocused, hasError } = this.state;

    return getDatePickerWrapperStyles(size, variant, isFocused, disabled || readonly, hasError);
  };

  /**
   * Render calendar header
   */
  private renderCalendarHeader = (): React.ReactNode => {
    const { currentMonth } = this.state;
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
      <View style={datePickerNativeStyles.calendarHeader}>
        <TouchableOpacity
          style={datePickerNativeStyles.calendarNavigationButton}
          onPress={() => this.handleMonthChange('prev')}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>‹</Text>
        </TouchableOpacity>
        
        <View style={datePickerNativeStyles.calendarNavigation}>
          <Text style={datePickerNativeStyles.calendarTitle}>
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </Text>
        </View>
        
        <TouchableOpacity
          style={datePickerNativeStyles.calendarNavigationButton}
          onPress={() => this.handleMonthChange('next')}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>›</Text>
        </TouchableOpacity>
      </View>
    );
  };

  /**
   * Render calendar week header
   */
  private renderCalendarWeekHeader = (): React.ReactNode => {
    const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

    return (
      <View style={datePickerNativeStyles.calendarWeekHeader}>
        {weekDays.map((day, index) => (
          <Text key={index} style={datePickerNativeStyles.calendarWeekDay}>
            {day}
          </Text>
        ))}
      </View>
    );
  };

  /**
   * Render calendar days
   */
  private renderCalendarDays = (): React.ReactNode => {
    const { currentMonth, selectedDate } = this.state;
    const { minDate, maxDate, disabledDates } = this.props;
    const today = new Date();

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const weeks: JSX.Element[] = [];
    const currentWeek: JSX.Element[] = [];

    for (let date = new Date(startDate); date <= lastDay; date.setDate(date.getDate() + 1)) {
      const dayStyles = getCalendarDayStyles(
        new Date(date),
        selectedDate,
        today,
        minDate,
        maxDate,
        disabledDates
      );

      const dayElement = (
        <TouchableOpacity
          key={date.getTime()}
          style={dayStyles}
          onPress={() => this.handleDaySelect(new Date(date))}
          disabled={dayStyles.opacity === 0.5}
        >
          <Text style={{ color: dayStyles.color, fontSize: 14 }}>
            {date.getDate()}
          </Text>
        </TouchableOpacity>
      );

      currentWeek.push(dayElement);

      if (currentWeek.length === 7 || date >= lastDay) {
        weeks.push(
          <View key={date.getTime()} style={datePickerNativeStyles.calendarWeekRow}>
            {currentWeek}
          </View>
        );
        currentWeek.length = 0;
      }
    }

    return (
      <View style={datePickerNativeStyles.calendarDaysGrid}>
        {weeks}
      </View>
    );
  };

  /**
   * Render calendar footer
   */
  private renderCalendarFooter = (): React.ReactNode => {
    const { showToday = true } = this.props;

    return (
      <View style={datePickerNativeStyles.calendarFooter}>
        {showToday && (
          <TouchableOpacity
            style={datePickerNativeStyles.calendarTodayButton}
            onPress={this.handleTodaySelect}
          >
            <Text style={{ color: '#fff', fontSize: 14, fontWeight: '500' }}>
              Today
            </Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          style={datePickerNativeStyles.calendarCloseButton}
          onPress={this.handleCalendarClose}
        >
          <Text style={{ fontSize: 14, fontWeight: '500' }}>
            Close
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  /**
   * Render calendar
   */
  private renderCalendar = (): React.ReactNode => {
    return (
      <View style={datePickerNativeStyles.datePickerCalendarContainer}>
        {this.renderCalendarHeader()}
        {this.renderCalendarWeekHeader()}
        <ScrollView style={{ maxHeight: 300 }}>
          {this.renderCalendarDays()}
        </ScrollView>
        {this.renderCalendarFooter()}
      </View>
    );
  };

  /**
   * Render loading overlay
   */
  private renderLoadingOverlay = (): React.ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <View style={datePickerNativeStyles.datePickerLoadingOverlay}>
        <Text style={{ fontSize: 16, fontWeight: '500', marginBottom: 8 }}>
          Loading...
        </Text>
        {loadingMessage && (
          <Text style={{ fontSize: 14, color: '#666', textAlign: 'center' }}>
            {loadingMessage}
          </Text>
        )}
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    return (
      <View
        style={[
          datePickerNativeStyles.datePickerErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="DatePicker Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          DatePicker Error
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          DatePicker encountered an error. Please check console for details.
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError, isOpen, loading } = this.state;
    const {
      children,
      placeholder,
      disabled = false,
      readonly = false,
      showClear = true,
      showIcon = true,
      showToday = true,
      selection = 'single',
      testId = 'datepicker',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onChange,
      onClear,
      onOpen,
      onClose,
      onFocus,
      onBlur,
      // Style props are handled separately
      theme,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();
    const wrapperStyles = this.getWrapperStyles();

    // Error boundary fallback
    if (hasError) {
      return this.renderErrorFallback();
    }

    return (
      <View
        style={containerStyles}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Date Picker'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'group'}
        accessibilityState={{
          disabled: disabled || readonly,
        }}
        testID={testId}
        {...restProps}
      >
        <View style={wrapperStyles}>
          <TextInput
            ref={this.inputRef}
            style={datePickerNativeStyles.datePickerInput}
            value={this.state.inputValue}
            onChangeText={this.handleInputChange}
            onFocus={this.handleInputFocus}
            onBlur={this.handleInputBlur}
            placeholder={placeholder}
            editable={!disabled && !readonly}
            accessible={true}
            accessibilityLabel={accessibilityLabel || 'Date input'}
            accessibilityRole="textbox"
          />

          {showClear && this.state.value && !disabled && !readonly && (
            <TouchableOpacity
              style={datePickerNativeStyles.datePickerClearButton}
              onPress={this.handleClear}
              accessible={true}
              accessibilityLabel="Clear date"
              accessibilityRole="button"
            >
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#666' }}>×</Text>
            </TouchableOpacity>
          )}

          {showIcon && (
            <TouchableOpacity
              style={datePickerNativeStyles.datePickerIconContainer}
              onPress={this.handleInputFocus}
              disabled={disabled || readonly}
              accessible={true}
              accessibilityLabel="Open calendar"
              accessibilityRole="button"
            >
              <Text style={{ fontSize: 20, color: '#666' }}>📅</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Loading overlay */}
        {loading && this.renderLoadingOverlay()}

        {/* Calendar modal */}
        {isOpen && (
          <Modal
            transparent={true}
            visible={isOpen}
            animationType="fade"
            onRequestClose={this.handleCalendarClose}
          >
            <TouchableWithoutFeedback onPress={this.handleCalendarClose}>
              <View style={datePickerNativeStyles.datePickerOverlay}>
                <TouchableWithoutFeedback>
                  <Animated.View
                    style={{
                      opacity: this.state.animatedValue,
                      transform: [
                        {
                          scale: this.state.animatedValue.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.8, 1],
                          }),
                        },
                      ],
                    }}
                  >
                    {this.renderCalendar()}
                  </Animated.View>
                </TouchableWithoutFeedback>
              </View>
            </TouchableWithoutFeedback>
          </Modal>
        )}
      </View>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default DatePicker;
