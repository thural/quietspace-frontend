/**
 * Slider Native Component
 *
 * React Native + Unistyles implementation of Slider component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Animated,
  PanResponder,
  Dimensions,
  Platform,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import type {
  ISliderProps,
  ISliderState,
  SliderType,
  SliderOrientation,
  SliderSize,
  SliderVariant,
  SliderHandleType,
  SliderMark,
  RangeValue
} from './interfaces/Sliders.types';
import {
  sliderNativeStyles,
  getSliderContainerStyles,
  getSliderWrapperStyles,
  getSliderTrackStyles,
  getSliderTrackFilledStyles,
  getSliderHandleStyles,
  getSliderValueStyles,
  getSliderTooltipStyles
} from './Slider.native.styles';

/**
 * Native Slider Component Props
 * Extends ISliderProps for React Native platform
 */
export interface ISliderNativeProps extends ISliderProps {
  // Inherits ALL functionality from ISliderProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Slider Component State
 */
interface ISliderNativeState extends ISliderState {
  animatedValue: Animated.Value;
  trackBounds: { left: number; top: number; width: number; height: number };
  handlePosition: { x: number; y: number };
}

/**
 * Slider Native Component
 *
 * Comprehensive slider implementation with native mobile optimizations,
 * gesture handling, and theme integration.
 */
class SliderNative extends React.PureComponent<ISliderNativeProps, ISliderNativeState> {
  static defaultProps: Partial<ISliderNativeProps> = {
    type: 'single',
    orientation: 'horizontal',
    variant: 'default',
    size: 'md',
    handleType: 'thumb',
    min: 0,
    max: 100,
    step: 1,
    precision: 0,
    showValue: true,
    showTooltip: false,
    showTrack: true,
    showMarks: false,
    disabled: false,
    readonly: false,
    animationDuration: 200,
    debounceTime: 16,
    testId: 'slider'
  };

  private animatedValue = new Animated.Value(0);
  private panResponder: any;
  private trackRef = React.createRef<View>();
  private debounceTimeout: NodeJS.Timeout | null = null;

  constructor(props: ISliderNativeProps) {
    super(props);

    // Initialize state
    const initialValue = props.value !== undefined ? props.value : props.defaultValue || 0;
    
    this.state = {
      value: initialValue,
      isDragging: false,
      isFocused: false,
      isHovered: false,
      dragStartValue: initialValue,
      percentage: this.calculatePercentage(initialValue),
      handlePosition: { x: 0, y: 0 },
      trackBounds: { left: 0, top: 0, width: 0, height: 0 },
      isMuted: false,
      animatedValue: new Animated.Value(this.calculatePercentage(initialValue))
    };

    // Set up pan responder for touch handling
    this.setupPanResponder();
  }

  /**
   * Component did mount - initialize slider
   */
  public override componentDidMount(): void {
    this.updateTrackBounds();
    this.updateHandlePosition();
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ISliderNativeProps): void {
    const { value } = this.props;
    const { value: stateValue } = this.state;

    if (prevProps.value !== value && value !== undefined) {
      this.setState({
        value,
        percentage: this.calculatePercentage(value),
        dragStartValue: value
      });
      this.animateToValue(value);
    }
  }

  /**
   * Component will unmount - clean up slider
   */
  public override componentWillUnmount(): void {
    // Clean up pan responder
    if (this.panResponder) {
      this.panResponder.panHandlers.release();
    }
    
    // Clean up debounce timeout
    if (this.debounceTimeout) {
      clearTimeout(this.debounceTimeout);
    }
  }

  /**
   * Set up pan responder for touch handling
   */
  private setupPanResponder = (): void => {
    this.panResponder = PanResponder.create({
      onMoveShouldSetPanResponder: () => {
        const { disabled, readonly } = this.props;
        return !disabled && !readonly;
      },
      onPanResponderGrant: () => {
        this.handleDragStart();
      },
      onPanResponderMove: (evt: any, gestureState: any) => {
        this.handleDragMove(gestureState);
      },
      onPanResponderRelease: () => {
        this.handleDragEnd();
      },
      onPanResponderTerminate: () => {
        this.handleDragEnd();
      }
    });
  };

  /**
   * Calculate percentage from value
   */
  private calculatePercentage = (value: number | number[] | RangeValue): number => {
    const { min = 0, max = 100 } = this.props;
    
    if (Array.isArray(value)) {
      // Handle array values (take the first for single slider)
      value = value[0] || 0;
    } else if (typeof value === 'object' && value !== null) {
      // Handle RangeValue
      value = value.values[0] || 0;
    }
    
    const normalizedValue = Math.max(min, Math.min(max, value as number));
    return ((normalizedValue - min) / (max - min)) * 100;
  };

  /**
   * Calculate value from percentage
   */
  private calculateValue = (percentage: number): number => {
    const { min = 0, max = 100, step = 1, precision = 0 } = this.props;
    
    const rawValue = min + (percentage / 100) * (max - min);
    const steppedValue = Math.round(rawValue / step) * step;
    const preciseValue = parseFloat(steppedValue.toFixed(precision));
    
    return Math.max(min, Math.min(max, preciseValue));
  };

  /**
   * Update track bounds for position calculations
   */
  private updateTrackBounds = (): void => {
    if (this.trackRef.current) {
      this.trackRef.current.measure((x, y, width, height, pageX, pageY) => {
        this.setState({
          trackBounds: { left: pageX, top: pageY, width, height }
        });
      });
    }
  };

  /**
   * Update handle position based on current value
   */
  private updateHandlePosition = (): void => {
    const { orientation } = this.props;
    const { percentage, trackBounds } = this.state;
    
    let x = 0, y = 0;
    
    if (orientation === 'horizontal') {
      x = (percentage / 100) * trackBounds.width;
      y = trackBounds.height / 2;
    } else {
      x = trackBounds.width / 2;
      y = trackBounds.height - (percentage / 100) * trackBounds.height;
    }
    
    this.setState({ handlePosition: { x, y } });
  };

  /**
   * Animate to specific value
   */
  private animateToValue = (value: number | number[] | RangeValue): void => {
    const { animationDuration = 200 } = this.props;
    const percentage = this.calculatePercentage(value);
    
    Animated.timing(this.animatedValue, {
      toValue: percentage,
      duration: animationDuration,
      useNativeDriver: false
    }).start();
  };

  /**
   * Handle drag start
   */
  private handleDragStart = (): void => {
    const { onChangeStart, value } = this.props;
    const { percentage } = this.state;
    
    this.setState({ 
      isDragging: true,
      dragStartValue: value || this.state.value
    });
    
    if (onChangeStart) {
      onChangeStart(value || this.state.value);
    }
  };

  /**
   * Handle drag move
   */
  private handleDragMove = (gestureState: any): void => {
    const { orientation, min = 0, max = 100, onChange } = this.props;
    const { trackBounds } = this.state;
    
    let percentage = 0;
    
    if (orientation === 'horizontal') {
      const x = Math.max(0, Math.min(trackBounds.width, gestureState.dx));
      percentage = (x / trackBounds.width) * 100;
    } else {
      const y = Math.max(0, Math.min(trackBounds.height, -gestureState.dy));
      percentage = (y / trackBounds.height) * 100;
    }
    
    const newValue = this.calculateValue(percentage);
    
    this.setState({
      percentage,
      value: newValue
    });
    
    // Debounced onChange
    if (this.debounceTimeout) {
      clearTimeout(this.debounceTimeout);
    }
    
    this.debounceTimeout = setTimeout(() => {
      if (onChange) {
        onChange(newValue);
      }
    }, this.props.debounceTime || 16);
  };

  /**
   * Handle drag end
   */
  private handleDragEnd = (): void => {
    const { onChangeEnd, value } = this.props;
    const { isDragging } = this.state;
    
    if (isDragging) {
      this.setState({ isDragging: false });
      
      if (onChangeEnd) {
        onChangeEnd(value || this.state.value);
      }
    }
  };

  /**
   * Handle track press
   */
  private handleTrackPress = (evt: any): void => {
    const { disabled, readonly, onChange } = this.props;
    const { trackBounds } = this.state;
    
    if (disabled || readonly) return;
    
    const { locationX, locationY } = evt.nativeEvent;
    let percentage = 0;
    
    if (this.props.orientation === 'horizontal') {
      percentage = (locationX / trackBounds.width) * 100;
    } else {
      percentage = ((trackBounds.height - locationY) / trackBounds.height) * 100;
    }
    
    const newValue = this.calculateValue(percentage);
    
    this.setState({
      percentage,
      value: newValue
    });
    
    this.animateToValue(newValue);
    
    if (onChange) {
      onChange(newValue);
    }
  };

  /**
   * Format value for display
   */
  private formatValue = (value: number | number[] | RangeValue): string => {
    const { formatter } = this.props;
    
    if (formatter) {
      return formatter(value);
    }
    
    if (Array.isArray(value)) {
      return value.map(v => v.toFixed(this.props.precision || 0)).join(' - ');
    } else if (typeof value === 'object' && value !== null) {
      return value.values.map(v => v.toFixed(this.props.precision || 0)).join(' - ');
    }
    
    return (value as number).toFixed(this.props.precision || 0);
  };

  /**
   * Render slider track
   */
  private renderTrack = (): React.ReactNode => {
    const { orientation, size, variant, showTrack } = this.props;
    const { percentage } = this.state;

    if (!showTrack) return null;

    const trackStyles = getSliderTrackStyles(orientation, size, variant);
    const trackFilledStyles = getSliderTrackFilledStyles(orientation, variant, percentage);

    return (
      <View style={trackStyles}>
        <View style={trackFilledStyles} />
      </View>
    );
  };

  /**
   * Render slider handle
   */
  private renderHandle = (): React.ReactNode => {
    const { handleType, size, variant, disabled } = this.props;
    const { isDragging, isFocused } = this.state;
    const percentage = this.calculatePercentage(this.state.value);

    const handleStyles = getSliderHandleStyles(
      handleType,
      size,
      variant,
      isFocused,
      disabled,
      isDragging
    );

    const animatedStyle = this.props.orientation === 'horizontal'
      ? { left: `${percentage}%`, marginLeft: -10 }
      : { bottom: `${percentage}%`, marginBottom: -10 };

    return (
      <Animated.View
        style={[handleStyles, animatedStyle]}
        {...this.panResponder.panHandlers}
      />
    );
  };

  /**
   * Render slider marks
   */
  private renderMarks = (): React.ReactNode => {
    const { marks, showMarks, orientation } = this.props;

    if (!showMarks || !marks || marks.length === 0) return null;

    return (
      <View style={
        orientation === 'horizontal' 
          ? sliderNativeStyles.sliderMarksHorizontal 
          : sliderNativeStyles.sliderMarksVertical
      }>
        {marks.map((mark, index) => {
          const percentage = this.calculatePercentage(mark.value);
          const position = orientation === 'horizontal'
            ? { left: `${percentage}%` }
            : { bottom: `${percentage}%` };

          return (
            <View key={index} style={[sliderNativeStyles.sliderMarkTick, position]}>
              {mark.label && (
                <Text style={sliderNativeStyles.sliderMarkLabel}>
                  {mark.label}
                </Text>
              )}
            </View>
          );
        })}
      </View>
    );
  };

  /**
   * Render slider value
   */
  private renderValue = (): React.ReactNode => {
    const { showValue, orientation } = this.props;
    const { value } = this.state;

    if (!showValue) return null;

    const valueStyles = getSliderValueStyles(orientation);

    return (
      <Text style={valueStyles}>
        {this.formatValue(value)}
      </Text>
    );
  };

  /**
   * Render value tooltip
   */
  private renderTooltip = (): React.ReactNode => {
    const { showTooltip, orientation } = this.props;
    const { value, isDragging } = this.state;

    if (!showTooltip || !isDragging) return null;

    const tooltipStyles = getSliderTooltipStyles(orientation);
    const percentage = this.calculatePercentage(value);
    const position = orientation === 'horizontal'
      ? { left: `${percentage}%` }
      : { bottom: `${percentage}%` };

    return (
      <View style={[tooltipStyles, position]}>
        <Text style={{ color: ColorTokens.textPrimary }}>
          {this.formatValue(value)}
        </Text>
      </View>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <View style={sliderNativeStyles.sliderLoadingContainer}>
        <Text style={sliderNativeStyles.sliderLoadingText}>
          {loadingMessage || 'Loading slider...'}
        </Text>
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (error: Error): React.ReactNode => {
    return (
      <View style={sliderNativeStyles.sliderErrorFallback}>
        <Text style={sliderNativeStyles.sliderErrorFallbackText}>
          Slider error: {error.message}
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
    console.error('Slider Error:', error, errorInfo);
  }

  /**
   * Render slider
   */
  public override render(): React.ReactNode {
    const {
      orientation,
      size,
      variant,
      disabled,
      loading,
      className,
      testId,
      accessibilityLabel,
      accessibilityHint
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
    const containerStyles = getSliderContainerStyles(orientation, size, disabled);
    const wrapperStyles = getSliderWrapperStyles(orientation);

    return (
      <View
        testId={testId}
        className={className}
        style={containerStyles}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityRole="slider"
        accessible={true}
        accessibilityValue={{ min: this.props.min || 0, max: this.props.max || 100, now: this.state.value as number }}
        accessibilityState={{ disabled: disabled || false }}
      >
        <View style={wrapperStyles}>
          <TouchableOpacity
            style={sliderNativeStyles.sliderTrack}
            onPress={this.handleTrackPress}
            disabled={disabled}
            activeOpacity={0.7}
            ref={this.trackRef}
          >
            {this.renderTrack()}
            {this.renderMarks()}
            {this.renderHandle()}
            {this.renderTooltip()}
          </TouchableOpacity>
        </View>
        {this.renderValue()}
      </View>
    );
  }
}

export default SliderNative;
