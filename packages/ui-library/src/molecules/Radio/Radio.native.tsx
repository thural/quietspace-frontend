/**
 * Radio Native Component
 *
 * React Native + Unistyles implementation of Radio component with comprehensive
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
  Platform,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import type {
  IRadioProps,
  IRadioState,
  RadioVariant
} from './interfaces/IRadio';
import {
  radioNativeStyles,
  getRadioContainerStyles,
  getRadioWrapperStyles,
  getRadioInputStyles,
  getRadioDotStyles,
  getRadioLabelStyles,
  getRadioDescriptionStyles,
  getRadioHelperTextStyles,
  getRadioErrorTextStyles,
  getRadioStateStyles
} from './Radio.native.styles';

/**
 * Native Radio Component Props
 * Extends IRadioProps for React Native platform
 */
export interface IRadioNativeProps extends IRadioProps {
  // Inherits ALL functionality from IRadioProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Radio Component State
 */
interface IRadioNativeState extends IRadioState {
  animatedValue: Animated.Value;
  scaleValue: Animated.Value;
}

/**
 * Radio Native Component
 *
 * Comprehensive radio implementation with native mobile optimizations,
 * gesture handling, and theme integration.
 */
class RadioNative extends React.PureComponent<IRadioNativeProps, IRadioNativeState> {
  static defaultProps: Partial<IRadioNativeProps> = {
    checked: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    readOnly: false,
    labelPosition: 'right',
    showError: false,
    showIcon: false,
    ariaLive: 'polite'
  };

  private animatedValue = new Animated.Value(0);
  private scaleValue = new Animated.Value(1);

  constructor(props: IRadioNativeProps) {
    super(props);

    this.state = {
      isMounted: false,
      isFocused: false,
      isPressed: false,
      internalChecked: props.checked || props.defaultChecked || false,
      animatedValue: new Animated.Value(0),
      scaleValue: new Animated.Value(1)
    };
  }

  /**
   * Component did mount - set up radio
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.animateCheck(this.getCheckedState());
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IRadioNativeProps): void {
    const { checked } = this.props;
    const { internalChecked } = this.state;

    // Update internal state if controlled component
    if (prevProps.checked !== checked && checked !== undefined) {
      this.setState({ internalChecked: checked });
      this.animateCheck(checked);
    }
  }

  /**
   * Component will unmount - clean up radio
   */
  public override componentWillUnmount(): void {
    // Clean up animations
    this.animatedValue.removeAllListeners();
    this.scaleValue.removeAllListeners();
  }

  /**
   * Get current checked state
   */
  private getCheckedState = (): boolean => {
    const { checked } = this.props;
    const { internalChecked } = this.state;

    // Use controlled state if provided, otherwise use internal state
    return checked !== undefined ? checked : internalChecked;
  };

  /**
   * Animate check state
   */
  private animateCheck = (checked: boolean): void => {
    Animated.timing(this.animatedValue, {
      toValue: checked ? 1 : 0,
      duration: 200,
      useNativeDriver: Platform.OS !== 'web'
    }).start();
  };

  /**
   * Animate press feedback
   */
  private animatePress = (): void => {
    Animated.sequence([
      Animated.timing(this.scaleValue, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: Platform.OS !== 'web'
      }),
      Animated.timing(this.scaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: Platform.OS !== 'web'
      })
    ]).start();
  };

  /**
   * Handle radio press
   */
  private handlePress = (): void => {
    const { disabled, loading, readOnly, onChange, onClick } = this.props;
    const { internalChecked } = this.state;

    if (disabled || loading || readOnly) return;

    // Animate press feedback
    this.animatePress();

    // Radio buttons can't be unchecked - only checked
    if (!internalChecked) {
      const newChecked = true;

      // Update internal state
      this.setState({ internalChecked: newChecked });

      // Call change handler
      if (onChange) {
        // Create mock event for compatibility
        const mockEvent = {
          target: { checked: newChecked }
        } as any;
        onChange(newChecked, mockEvent);
      }

      // Animate check
      this.animateCheck(newChecked);
    }

    // Call click handler
    if (onClick) {
      const mockEvent = {
        target: { checked: !internalChecked }
      } as any;
      onClick(mockEvent);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { disabled, onFocus } = this.props;

    if (disabled) return;

    this.setState({ isFocused: true });

    // Call focus handler
    if (onFocus) {
      const mockEvent = {
        target: { focused: true }
      } as any;
      onFocus(mockEvent);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });

    // Call blur handler
    if (onBlur) {
      const mockEvent = {
        target: { focused: false }
      } as any;
      onBlur(mockEvent);
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (key: string): void => {
    const { onKeyDown, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) return;

    // Call key down handler
    if (onKeyDown) {
      const mockEvent = {
        key,
        target: { key }
      } as any;
      onKeyDown(mockEvent);
    }

    // Handle space key for selection
    if (key === ' ') {
      this.handlePress();
    }
  };

  /**
   * Render radio input
   */
  private renderRadioInput = (): React.ReactNode => {
    const { variant, size, disabled, showIcon, checkedIcon, uncheckedIcon } = this.props;
    const { isFocused } = this.state;
    const checked = this.getCheckedState();

    const inputStyles = getRadioInputStyles(
      variant,
      size,
      checked,
      isFocused,
      disabled,
      this.props.showError || !!this.props.error
    );

    const dotStyles = getRadioDotStyles(
      size,
      checked,
      disabled
    );

    const animatedScale = {
      transform: [{ scale: this.scaleValue }]
    };

    // Render custom icon if provided
    if (showIcon && (checkedIcon || uncheckedIcon)) {
      const iconContainerStyles = radioNativeStyles.radioIconContainer;
      const iconStyles = [
        radioNativeStyles.radioIcon,
        checked ? radioNativeStyles.radioIconChecked : {},
        disabled ? radioNativeStyles.radioIconDisabled : {}
      ];

      return (
        <Animated.View style={[inputStyles, animatedScale]}>
          <View style={iconContainerStyles}>
            <Text style={iconStyles}>
              {checked ? (checkedIcon || '●') : (uncheckedIcon || '○')}
            </Text>
          </View>
        </Animated.View>
      );
    }

    // Render default radio with dot
    return (
      <Animated.View style={[inputStyles, animatedScale]}>
        <View style={dotStyles} />
      </Animated.View>
    );
  };

  /**
   * Render radio label
   */
  private renderRadioLabel = (): React.ReactNode => {
    const { label, size, disabled } = this.props;
    const { isFocused } = this.state;

    if (!label) return null;

    const labelStyles = getRadioLabelStyles(
      size,
      isFocused,
      disabled,
      this.props.showError || !!this.props.error
    );

    return (
      <Text style={labelStyles}>
        {label}
      </Text>
    );
  };

  /**
   * Render radio description
   */
  private renderRadioDescription = (): React.ReactNode => {
    const { description, disabled } = this.props;

    if (!description) return null;

    const descriptionStyles = getRadioDescriptionStyles(disabled);

    return (
      <Text style={descriptionStyles}>
        {description}
      </Text>
    );
  };

  /**
   * Render helper text
   */
  private renderHelperText = (): React.ReactNode => {
    const { helperText } = this.props;

    if (!helperText) return null;

    const helperTextStyles = getRadioHelperTextStyles();

    return (
      <Text style={helperTextStyles}>
        {helperText}
      </Text>
    );
  };

  /**
   * Render error text
   */
  private renderErrorText = (): React.ReactNode => {
    const { error, showError } = this.props;

    if (!error && !showError) return null;

    const errorTextStyles = getRadioErrorTextStyles();

    return (
      <Text style={errorTextStyles}>
        {error || 'This field is required'}
      </Text>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <View style={radioNativeStyles.radioLoadingContainer}>
        <Text style={radioNativeStyles.radioLoadingText}>
          {loadingMessage || 'Loading radio...'}
        </Text>
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (error: Error): React.ReactNode => {
    return (
      <View style={radioNativeStyles.radioErrorFallback}>
        <Text style={radioNativeStyles.radioErrorFallbackText}>
          Radio error: {error.message}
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
    console.error('Radio Error:', error, errorInfo);
  }

  /**
   * Render radio
   */
  public override render(): React.ReactNode {
    const {
      variant,
      size,
      disabled,
      loading,
      className,
      testId,
      accessibilityLabel,
      accessibilityHint,
      label,
      labelPosition,
      error,
      showError
    } = this.props;
    const { hasError, error: stateError } = this.state;

    // Handle error state
    if (hasError && stateError) {
      return this.renderErrorFallback(stateError);
    }

    // Handle loading state
    if (loading) {
      return this.renderLoading();
    }

    // Get dynamic styles
    const containerStyles = getRadioContainerStyles(size, disabled);
    const wrapperStyles = getRadioWrapperStyles(labelPosition);

    return (
      <View
        testId={testId}
        className={className}
        style={containerStyles}
        accessibilityLabel={accessibilityLabel || label}
        accessibilityHint={accessibilityHint}
        accessibilityRole="radio"
        accessible={true}
        accessibilityState={{
          checked: this.getCheckedState(),
          disabled: disabled || false
        }}
      >
        <TouchableOpacity
          style={wrapperStyles}
          onPress={this.handlePress}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          disabled={disabled}
          activeOpacity={0.7}
        >
          {this.renderRadioInput()}
          {this.renderRadioLabel()}
        </TouchableOpacity>
        {this.renderRadioDescription()}
        {this.renderHelperText()}
        {this.renderErrorText()}
      </View>
    );
  }
}

export default RadioNative;
