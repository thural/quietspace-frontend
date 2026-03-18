/**
 * Switch Native Component
 *
 * React Native + Unistyles implementation of Switch component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Animated,
  Switch as RNSwitch,
  Text,
  Platform,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ISwitchProps } from './interfaces/Switch';
import { 
  switchNativeStyles, 
  getSwitchContainerStyles, 
  getSwitchLabelStyles,
  getSwitchInputWrapperStyles,
  getSwitchSliderStyles,
  getSwitchThumbStyles,
  getSwitchStateStyles
} from './Switch.native.styles';

/**
 * Native Switch Component Props
 * Extends ISwitchProps for React Native platform
 */
export interface ISwitchNativeProps extends ISwitchProps {
  // Inherits ALL functionality from ISwitchProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Switch Component State
 */
interface ISwitchNativeState extends IBaseComponentState {
  animatedValue: Animated.Value;
  isHovered: boolean;
  isFocused: boolean;
}

/**
 * Switch Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Switch extends BaseClassComponent<ISwitchNativeProps, ISwitchNativeState> {
  static displayName = 'Switch';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ISwitchNativeState> {
    return {
      animatedValue: new Animated.Value(0),
      isHovered: false,
      isFocused: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { checked = false, onAnalytics, name } = this.props;
    
    // Initialize animated value
    this.state.animatedValue.setValue(checked ? 1 : 0);
    
    if (onAnalytics) {
      onAnalytics('switch_mount', {
        timestamp: new Date(),
        switchName: name,
        action: 'mounted',
        initialState: checked,
      });
    }
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: ISwitchNativeProps): void {
    const { checked = false } = this.props;
    
    if (prevProps.checked !== checked) {
      Animated.timing(this.state.animatedValue, {
        toValue: checked ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
      
      if (this.props.onAnalytics) {
        this.props.onAnalytics('switch_change', {
          timestamp: new Date(),
          switchName: this.props.name,
          action: 'changed',
          oldValue: prevProps.checked,
          newValue: checked,
        });
      }
    }
  }

  /**
   * Handle switch toggle
   */
  private handleToggle = (): void => {
    const { checked = false, onChange, disabled, onAnalytics, name } = this.props;

    if (disabled) return;

    const newValue = !checked;
    
    if (onChange) {
      onChange(newValue);
    }

    if (onAnalytics) {
      onAnalytics('switch_toggle', {
        timestamp: new Date(),
        switchName: name,
        action: 'toggled',
        oldValue: checked,
        newValue,
      });
    }

    // Animate the switch
    Animated.timing(this.state.animatedValue, {
      toValue: newValue ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  /**
   * Handle press in
   */
  private handlePressIn = (): void => {
    const { disabled } = this.props;

    if (disabled) return;

    this.setState({ isHovered: true });
  };

  /**
   * Handle press out
   */
  private handlePressOut = (): void => {
    this.setState({ isHovered: false });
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
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ISwitchNativeState> {
    return {
      hasError: true,
      error,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    this.setState({
      error,
      errorInfo,
    });
  }

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { disabled = false } = this.props;
    const { isHovered, isFocused, hasError } = this.state;

    const containerStyles = getSwitchContainerStyles(disabled);
    const stateStyles = getSwitchStateStyles(isHovered, isFocused, disabled, hasError);

    return {
      ...switchNativeStyles.switchContainer,
      ...containerStyles,
      ...stateStyles,
    };
  };

  /**
   * Get label styles
   */
  private getLabelStyles = () => {
    const { size = 'md' } = this.props;
    return getSwitchLabelStyles(size);
  };

  /**
   * Get switch styles
   */
  private getSwitchStyles = () => {
    const { checked = false, disabled = false, size = 'md' } = this.props;

    const sliderStyles = getSwitchSliderStyles(checked, disabled, size);
    const thumbStyles = getSwitchThumbStyles(checked, size);

    return {
      ...sliderStyles,
      ...thumbStyles,
    };
  };

  /**
   * Render switch label
   */
  private renderLabel = (): React.ReactNode => {
    const { label, labelPosition = 'right' } = this.props;

    if (!label) return null;

    const labelStyles = this.getLabelStyles();

    return (
      <Text style={labelStyles}>
        {label}
      </Text>
    );
  };

  /**
   * Render custom switch (for iOS)
   */
  private renderCustomSwitch = (): React.ReactNode => {
    const { checked = false, disabled = false } = this.props;
    const { isHovered, isFocused } = this.state;

    const switchStyles = this.getSwitchStyles();
    const inputWrapperStyles = getSwitchInputWrapperStyles(this.props.size);

    return (
      <TouchableOpacity
        onPress={this.handleToggle}
        onPressIn={this.handlePressIn}
        onPressOut={this.handlePressOut}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={disabled}
        style={[
          inputWrapperStyles,
          switchStyles,
          {
            opacity: this.state.animatedValue,
          },
        ]}
        activeOpacity={0.8}
      >
        <Animated.View
          style={[
            {
              transform: [{
                translateX: this.state.animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 26],
                }),
              }],
            },
          ]}
        />
      </TouchableOpacity>
    );
  };

  /**
   * Render native switch (for Android)
   */
  private renderNativeSwitch = (): React.ReactNode => {
    const { checked = false, disabled = false, onAnalytics, name } = this.props;

    return (
      <RNSwitch
        value={checked}
        onValueChange={(value: boolean) => {
          if (this.props.onChange) {
            this.props.onChange(value);
          }
          
          if (onAnalytics) {
            onAnalytics('switch_native_change', {
              timestamp: new Date(),
              switchName: name,
              action: 'native_changed',
              newValue: value,
            });
          }
        }}
        disabled={disabled}
        trackColor={{
          false: ColorTokens.border,
          true: ColorTokens.primary,
        }}
        thumbColor={ColorTokens.white}
        ios_backgroundColor={ColorTokens.border}
      />
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    const { label } = this.props;

    return (
      <View
        style={[
          switchNativeStyles.switchErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Switch Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          Switch Error
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          Switch encountered an error. Please check console for details.
        </Text>
        {label && (
          <Text style={{ fontSize: 12, marginTop: 4, color: '#fff' }}>
            Label: {label}
          </Text>
        )}
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      checked = false,
      disabled = false,
      label,
      labelPosition = 'right',
      size = 'md',
      onChange,
      testId = 'switch',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Style props are handled separately
      style,
      theme,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

    // Error boundary fallback
    if (this.state.hasError) {
      return this.renderErrorFallback();
    }

    // Determine which switch to use based on platform
    const useCustomSwitch = Platform.OS === 'ios';

    return (
      <View
        style={containerStyles}
        accessible={true}
        accessibilityLabel={accessibilityLabel || (label ? `Switch: ${label}` : 'Switch')}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'switch'}
        accessibilityState={{
          disabled: disabled,
          checked: checked,
        }}
        testID={testId}
        {...restProps}
      >
        {label && labelPosition === 'left' && this.renderLabel()}
        
        {useCustomSwitch ? this.renderCustomSwitch() : this.renderNativeSwitch()}
        
        {label && labelPosition === 'right' && this.renderLabel()}
        
        {children}
      </View>
    );
  }
}

export default Switch;
