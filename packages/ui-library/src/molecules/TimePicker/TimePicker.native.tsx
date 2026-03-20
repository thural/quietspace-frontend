/**
 * TimePicker Native Component
 *
 * React Native + Unistyles implementation of TimePicker component with comprehensive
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
import type {
  ITimePickerProps,
  TimePickerVariant,
  TimePickerFormat,
  TimePickerPeriod,
  ITimePickerInputProps,
  ITimePickerClockProps,
  ITimePickerState
} from './interfaces/ITimePicker';
import {
  timePickerNativeStyles,
  getTimePickerContainerStyles,
  getTimePickerWrapperStyles,
  getTimePickerClockContainerStyles,
  getClockWheelItemTextStyles,
  getClockPeriodTextStyles
} from './TimePicker.native.styles';

/**
 * TimePicker Native Component
 *
 * Comprehensive time picker implementation with native mobile optimizations,
 * gesture handling, and theme integration.
 */
class TimePickerNative extends React.Component<ITimePickerProps, ITimePickerState> {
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

  private modalAnimation = new Animated.Value(0);
  private fadeAnimation = new Animated.Value(0);
  private scrollRef = React.createRef<ScrollView>();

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
    // Clean up animations
    this.modalAnimation.removeAllListeners();
    this.fadeAnimation.removeAllListeners();
  }

  /**
   * Get period from time value
   */
  private getPeriod = (time: Date | null): TimePickerPeriod => {
    if (!time) return 'AM';
    
    const hours = time.getHours();
    return hours >= 12 ? 'PM' : 'AM';
  };

  /**
   * Format time for display
   */
  private formatTime = (time: Date | null, format: TimePickerFormat): string => {
    if (!time) return '';

    const hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();

    if (format === '24-hour') {
      return this.showSeconds
        ? `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        : `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    } else {
      const displayHours = hours % 12 || 12;
      const period = hours >= 12 ? 'PM' : 'AM';
      return this.showSeconds
        ? `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${period}`
        : `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
  };

  /**
   * Parse time from string
   */
  private parseTime = (timeString: string, format: TimePickerFormat): Date | null => {
    if (!timeString.trim()) return null;

    try {
      if (format === '24-hour') {
        const [hours, minutes, seconds] = timeString.split(':').map(Number);
        const date = new Date();
        date.setHours(hours || 0, minutes || 0, seconds || 0, 0);
        return date;
      } else {
        const match = timeString.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);
        if (match) {
          let [_, hours, minutes, seconds, period] = match;
          let hour24 = parseInt(hours) || 0;
          
          if (period?.toUpperCase() === 'PM' && hour24 !== 12) {
            hour24 += 12;
          } else if (period?.toUpperCase() === 'AM' && hour24 === 12) {
            hour24 = 0;
          }

          const date = new Date();
          date.setHours(hour24, parseInt(minutes) || 0, parseInt(seconds) || 0, 0);
          return date;
        }
      }
    } catch (error) {
      console.warn('TimePicker: Failed to parse time string', error);
    }

    return null;
  };

  /**
   * Handle input change
   */
  private handleInputChange = (text: string): void => {
    const { format, onChange } = this.props;

    this.setState({ inputValue: text });

    const parsedTime = this.parseTime(text, format);
    if (parsedTime) {
      this.setState({
        value: parsedTime,
        period: this.getPeriod(parsedTime)
      });
      onChange?.(parsedTime, text);
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (): void => {
    const { disabled, readonly, onFocus } = this.props;

    if (disabled || readonly) return;

    this.setState({ isFocused: true, isOpen: true });
    this.animateModalOpen();
    onFocus?.();
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });
    onBlur?.();
  };

  /**
   * Handle clear button press
   */
  private handleClearPress = (): void => {
    const { onClear, onChange } = this.props;

    this.setState({
      value: null,
      inputValue: '',
      period: 'AM'
    });

    onClear?.();
    onChange?.(null, '');
  };

  /**
   * Handle modal close
   */
  private handleModalClose = (): void => {
    const { onClose } = this.props;

    this.animateModalClose(() => {
      this.setState({ isOpen: false });
      onClose?.();
    });
  };

  /**
   * Handle time selection
   */
  private handleTimeSelect = (time: Date): void => {
    const { format, onChange } = this.props;

    this.setState({
      value: time,
      inputValue: this.formatTime(time, format),
      period: this.getPeriod(time)
    });

    onChange?.(time, this.formatTime(time, format));
  };

  /**
   * Handle period change
   */
  private handlePeriodChange = (period: TimePickerPeriod): void => {
    const { value, format, onChange } = this.props;

    if (!value) return;

    const newTime = new Date(value);
    const currentHours = newTime.getHours();

    if (period === 'AM' && currentHours >= 12) {
      newTime.setHours(currentHours - 12);
    } else if (period === 'PM' && currentHours < 12) {
      newTime.setHours(currentHours + 12);
    }

    this.setState({
      value: newTime,
      inputValue: this.formatTime(newTime, format),
      period
    });

    onChange?.(newTime, this.formatTime(newTime, format));
  };

  /**
   * Handle "now" button press
   */
  private handleNowPress = (): void => {
    const now = new Date();
    this.handleTimeSelect(now);
    this.handleModalClose();
  };

  /**
   * Handle confirm button press
   */
  private handleConfirmPress = (): void => {
    this.handleModalClose();
  };

  /**
   * Animate modal open
   */
  private animateModalOpen = (): void => {
    Animated.parallel([
      Animated.timing(this.modalAnimation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: Platform.OS !== 'web'
      }),
      Animated.timing(this.fadeAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: Platform.OS !== 'web'
      })
    ]).start();
  };

  /**
   * Animate modal close
   */
  private animateModalClose = (callback?: () => void): void => {
    Animated.parallel([
      Animated.timing(this.modalAnimation, {
        toValue: 0,
        duration: 250,
        useNativeDriver: Platform.OS !== 'web'
      }),
      Animated.timing(this.fadeAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: Platform.OS !== 'web'
      })
    ]).start(callback);
  };

  /**
   * Generate hour options
   */
  private generateHourOptions = (): number[] => {
    const { format } = this.props;
    const hours: number[] = [];

    if (format === '24-hour') {
      for (let i = 0; i < 24; i++) {
        hours.push(i);
      }
    } else {
      for (let i = 1; i <= 12; i++) {
        hours.push(i);
      }
    }

    return hours;
  };

  /**
   * Generate minute options
   */
  private generateMinuteOptions = (): number[] => {
    const { step } = this.props;
    const minutes: number[] = [];

    for (let i = 0; i < 60; i += step) {
      minutes.push(i);
    }

    return minutes;
  };

  /**
   * Generate second options
   */
  private generateSecondOptions = (): number[] => {
    const { step } = this.props;
    const seconds: number[] = [];

    for (let i = 0; i < 60; i += step) {
      seconds.push(i);
    }

    return seconds;
  };

  /**
   * Render time input
   */
  private renderTimeInput = (): React.ReactNode => {
    const {
      placeholder,
      disabled,
      readonly,
      showClear,
      accessibilityLabel,
      testId
    } = this.props;
    const { inputValue, value } = this.state;

    return (
      <View style={timePickerNativeStyles.timePickerWrapper}>
        <TextInput
          testID={testId}
          accessibilityLabel={accessibilityLabel}
          accessibilityRole="textbox"
          style={timePickerNativeStyles.timePickerInput}
          value={inputValue}
          placeholder={placeholder}
          placeholderTextColor="#6c757d"
          editable={!disabled && !readonly}
          onFocus={this.handleInputFocus}
          onBlur={this.handleInputBlur}
          onChangeText={this.handleInputChange}
        />

        {showClear && value && !disabled && !readonly && (
          <TouchableOpacity
            style={timePickerNativeStyles.timePickerClearButton}
            onPress={this.handleClearPress}
            accessibilityLabel="Clear time"
            accessibilityRole="button"
          >
            <Text style={timePickerNativeStyles.timePickerClearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  /**
   * Render clock wheel
   */
  private renderClockWheel = (type: 'hours' | 'minutes' | 'seconds'): React.ReactNode => {
    const { value, format } = this.props;
    const { period } = this.state;

    let options: number[];
    let currentValue: number;

    switch (type) {
      case 'hours':
        options = this.generateHourOptions();
        currentValue = value ? (format === '24-hour' ? value.getHours() : (value.getHours() % 12 || 12)) : 0;
        break;
      case 'minutes':
        options = this.generateMinuteOptions();
        currentValue = value ? value.getMinutes() : 0;
        break;
      case 'seconds':
        options = this.generateSecondOptions();
        currentValue = value ? value.getSeconds() : 0;
        break;
    }

    return (
      <ScrollView
        style={timePickerNativeStyles.clockWheel}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        {options.map((option) => {
          const isSelected = option === currentValue;
          const itemStyles = getClockWheelItemTextStyles(isSelected, false);

          return (
            <TouchableOpacity
              key={`${type}-${option}`}
              style={timePickerNativeStyles.clockWheelItem}
              onPress={() => {
                if (value) {
                  const newTime = new Date(value);
                  switch (type) {
                    case 'hours':
                      if (format === '24-hour') {
                        newTime.setHours(option);
                      } else {
                        const currentHours = newTime.getHours();
                        const baseHours = currentHours >= 12 ? 12 : 0;
                        newTime.setHours(baseHours + (option === 12 ? 0 : option));
                      }
                      break;
                    case 'minutes':
                      newTime.setMinutes(option);
                      break;
                    case 'seconds':
                      newTime.setSeconds(option);
                      break;
                  }
                  this.handleTimeSelect(newTime);
                }
              }}
              accessibilityLabel={`${type} ${option}`}
              accessibilityRole="button"
            >
              <Text style={itemStyles}>
                {option.toString().padStart(2, '0')}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  };

  /**
   * Render period selector
   */
  private renderPeriodSelector = (): React.ReactNode => {
    const { format, showPeriod } = this.props;
    const { period } = this.state;

    if (format !== '12-hour' || !showPeriod) return null;

    return (
      <View style={timePickerNativeStyles.clockPeriodContainer}>
        {(['AM', 'PM'] as TimePickerPeriod[]).map((p) => {
          const isActive = p === period;
          const buttonStyles = isActive
            ? timePickerNativeStyles.clockPeriodButtonActive
            : timePickerNativeStyles.clockPeriodButton;
          const textStyles = getClockPeriodTextStyles(isActive, false);

          return (
            <TouchableOpacity
              key={p}
              style={buttonStyles}
              onPress={() => this.handlePeriodChange(p)}
              accessibilityLabel={`Period ${p}`}
              accessibilityRole="button"
            >
              <Text style={textStyles}>{p}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  /**
   * Render clock modal
   */
  private renderClockModal = (): React.ReactNode => {
    const { showSeconds } = this.props;
    const { isOpen } = this.state;

    if (!isOpen) return null;

    const modalStyle = {
      transform: [
        {
          translateY: this.modalAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: [Dimensions.get('window').height, 0]
          })
        }
      ]
    };

    const fadeStyle = {
      opacity: this.fadeAnimation
    };

    return (
      <Modal
        transparent={true}
        visible={isOpen}
        onRequestClose={this.handleModalClose}
        animationType="none"
      >
        <TouchableWithoutFeedback onPress={this.handleModalClose}>
          <Animated.View style={[timePickerNativeStyles.timePickerOverlay, fadeStyle]}>
            <TouchableWithoutFeedback>
              <Animated.View style={[timePickerNativeStyles.timePickerClockContainer, modalStyle]}>
                {/* Clock Header */}
                <View style={timePickerNativeStyles.clockHeader}>
                  <Text style={timePickerNativeStyles.clockTitle}>Select Time</Text>
                  <TouchableOpacity
                    style={timePickerNativeStyles.clockCloseButton}
                    onPress={this.handleModalClose}
                    accessibilityLabel="Close time picker"
                    accessibilityRole="button"
                  >
                    <Text style={timePickerNativeStyles.clockCloseButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>

                {/* Clock Time Display */}
                <View style={timePickerNativeStyles.clockTimeDisplay}>
                  {this.renderClockWheel('hours')}
                  <Text style={timePickerNativeStyles.clockTimeSeparator}>:</Text>
                  {this.renderClockWheel('minutes')}
                  {showSeconds && (
                    <>
                      <Text style={timePickerNativeStyles.clockTimeSeparator}>:</Text>
                      {this.renderClockWheel('seconds')}
                    </>
                  )}
                </View>

                {/* Period Selector */}
                {this.renderPeriodSelector()}

                {/* Clock Footer */}
                <View style={timePickerNativeStyles.clockFooter}>
                  <TouchableOpacity
                    style={timePickerNativeStyles.clockNowButton}
                    onPress={this.handleNowPress}
                    accessibilityLabel="Set current time"
                    accessibilityRole="button"
                  >
                    <Text style={timePickerNativeStyles.clockNowButtonText}>Now</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={timePickerNativeStyles.clockConfirmButton}
                    onPress={this.handleConfirmPress}
                    accessibilityLabel="Confirm time selection"
                    accessibilityRole="button"
                  >
                    <Text style={timePickerNativeStyles.clockConfirmButtonText}>Confirm</Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            </TouchableWithoutFeedback>
          </Animated.View>
        </TouchableWithoutFeedback>
      </Modal>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <View style={timePickerNativeStyles.timePickerLoadingContainer}>
        <Text style={timePickerNativeStyles.timePickerLoadingText}>
          {loadingMessage}
        </Text>
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (error: Error): React.ReactNode => {
    return (
      <View style={timePickerNativeStyles.timePickerErrorFallback}>
        <Text style={timePickerNativeStyles.timePickerErrorFallbackText}>
          Time picker error: {error.message}
        </Text>
      </View>
    );
  };

  /**
   * Get error from state or props
   */
  static getDerivedStateFromError(error: Error): { hasError: boolean; error: Error } {
    return {
      hasError: true,
      error
    };
  }

  /**
   * Handle component errors
   */
  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('TimePicker Error:', error, errorInfo);
  }

  /**
   * Render time picker
   */
  public override render(): React.ReactNode {
    const {
      variant,
      size,
      disabled,
      loading,
      className,
      testId,
      accessibilityLabel
    } = this.props;
    const { hasError, error } = this.state;

    // Handle error state
    if (hasError && error) {
      return this.renderErrorFallback(error);
    }

    // Handle loading state
    if (loading) {
      return this.renderLoading();
    }

    // Get dynamic styles
    const containerStyles = getTimePickerContainerStyles(variant, size, disabled);
    const wrapperStyles = getTimePickerWrapperStyles(variant, size);

    return (
      <View
        testId={testId}
        className={className}
        style={[timePickerNativeStyles.timePickerContainer, containerStyles]}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="group"
        accessible={true}
      >
        {this.renderTimeInput()}
        {this.renderClockModal()}
      </View>
    );
  }
}

export default TimePickerNative;
