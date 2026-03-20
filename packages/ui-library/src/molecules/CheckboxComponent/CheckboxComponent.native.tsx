/**
 * Checkbox Native Component
 *
 * React Native + Unistyles implementation of Checkbox component with comprehensive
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
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ICheckboxProps, ICheckboxState } from './interfaces/ICheckboxComponent';
import {
  checkboxNativeStyles,
  getCheckboxContainerStyles,
  getCheckboxWrapperStyles,
  getCheckboxInputStyles,
  getCheckboxCheckmarkStyles,
  getCheckboxLabelStyles,
  getCheckboxStateStyles
} from './CheckboxComponent.native.styles';

/**
 * Native Checkbox Component Props
 * Extends ICheckboxProps for React Native platform
 */
export interface ICheckboxNativeProps extends ICheckboxProps {
  // Inherits ALL functionality from ICheckboxProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Checkbox Component State
 */
interface ICheckboxNativeState extends ICheckboxState {
  animatedValue: Animated.Value;
  scaleValue: Animated.Value;
}

/**
 * Checkbox Native Component
 *
 * Comprehensive checkbox implementation with native mobile optimizations,
 * gesture handling, and theme integration.
 */
class CheckboxNative extends BaseClassComponent<ICheckboxNativeProps, ICheckboxNativeState> {
  static defaultProps: Partial<ICheckboxNativeProps> = {
    checked: false,
    disabled: false,
    variant: 'default',
    size: 'md'
  };

  private animatedValue = new Animated.Value(0);
  private scaleValue = new Animated.Value(1);

  constructor(props: ICheckboxNativeProps) {
    super(props);

    this.state = {
      isMounted: false,
      isFocused: false,
      animatedValue: new Animated.Value(0),
      scaleValue: new Animated.Value(1)
    };
  }

  /**
   * Component did mount - set up checkbox
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.animateCheck(this.props.checked || false);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ICheckboxNativeProps): void {
    if (prevProps.checked !== this.props.checked) {
      this.animateCheck(this.props.checked || false);
    }
  }

  /**
   * Component will unmount - clean up checkbox
   */
  public override componentWillUnmount(): void {
    // Clean up animations
    this.animatedValue.removeAllListeners();
    this.scaleValue.removeAllListeners();
  }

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
   * Handle checkbox press
   */
  private handlePress = (): void => {
    const { disabled, checked, onChange, onValueChange, value } = this.props;

    if (disabled) return;

    // Animate press feedback
    this.animatePress();

    // Toggle checked state
    const newChecked = !checked;

    // Call standard onChange
    if (onChange) {
      onChange(newChecked);
    }

    // Call enhanced onValueChange if value is provided
    if (onValueChange && value !== undefined) {
      onValueChange(value, newChecked);
    }

    // Animate check
    this.animateCheck(newChecked);
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { disabled } = this.props;

    if (disabled) return;

    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Render checkbox input
   */
  private renderCheckboxInput = (): React.ReactNode => {
    const { checked, variant, size, disabled } = this.props;
    const { isFocused } = this.state;

    const inputStyles = getCheckboxInputStyles(
      variant,
      size,
      checked,
      isFocused,
      disabled,
      false // hasError - would need to be passed as prop
    );

    const checkmarkStyles = getCheckboxCheckmarkStyles(
      size,
      checked,
      disabled
    );

    const animatedScale = {
      transform: [{ scale: this.scaleValue }]
    };

    return (
      <Animated.View style={[inputStyles, animatedScale]}>
        <Text style={checkmarkStyles}>✓</Text>
      </Animated.View>
    );
  };

  /**
   * Render checkbox label
   */
  private renderCheckboxLabel = (): React.ReactNode => {
    const { label, size, disabled } = this.props;
    const { isFocused } = this.state;

    if (!label) return null;

    const labelStyles = getCheckboxLabelStyles(
      size,
      isFocused,
      disabled,
      false // hasError - would need to be passed as prop
    );

    return (
      <Text style={labelStyles}>
        {label}
      </Text>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <View style={checkboxNativeStyles.checkboxLoadingContainer}>
        <Text style={checkboxNativeStyles.checkboxLoadingText}>
          {loadingMessage || 'Loading checkbox...'}
        </Text>
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (error: Error): React.ReactNode => {
    return (
      <View style={checkboxNativeStyles.checkboxErrorFallback}>
        <Text style={checkboxNativeStyles.checkboxErrorFallbackText}>
          Checkbox error: {error.message}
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
    console.error('Checkbox Error:', error, errorInfo);
  }

  /**
   * Render checkbox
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
      label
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
    const containerStyles = getCheckboxContainerStyles(size, disabled);
    const wrapperStyles = getCheckboxWrapperStyles();

    return (
      <View
        testId={testId}
        className={className}
        style={containerStyles}
        accessibilityLabel={accessibilityLabel || label}
        accessibilityHint={accessibilityHint}
        accessibilityRole="checkbox"
        accessible={true}
        accessibilityState={{
          checked: this.props.checked || false,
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
          {this.renderCheckboxInput()}
          {this.renderCheckboxLabel()}
        </TouchableOpacity>
      </View>
    );
  }
}

export default CheckboxNative;
