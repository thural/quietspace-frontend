/**
 * CheckBox Native Component
 *
 * React Native + Unistyles implementation of CheckBox component with comprehensive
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
  Text,
  Platform,
  CheckBox as RNCheckBox,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ICheckBoxProps } from './interfaces/ICheckBox';
import { 
  checkBoxNativeStyles, 
  getCheckBoxContainerStyles, 
  getCheckBoxWrapperStyles,
  getCheckBoxVisualStyles,
  getCheckBoxCheckmarkStyles,
  getCheckBoxLabelStyles,
  getCheckBoxStateStyles
} from './CheckBox.native.styles';

/**
 * Native CheckBox Component Props
 * Extends ICheckBoxProps for React Native platform
 */
export interface ICheckBoxNativeProps extends ICheckBoxProps {
  // Inherits ALL functionality from ICheckBoxProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native CheckBox Component State
 */
interface ICheckBoxNativeState extends IBaseComponentState {
  checked: boolean;
  isFocused: boolean;
  isHovered: boolean;
  animatedValue: Animated.Value;
  checkmarkScale: Animated.Value;
  mounted: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
}

/**
 * CheckBox Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class CheckBox extends BaseClassComponent<ICheckBoxNativeProps, ICheckBoxNativeState> {
  static displayName = 'CheckBox';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ICheckBoxNativeState> {
    return {
      checked: false,
      isFocused: false,
      isHovered: false,
      animatedValue: new Animated.Value(0),
      checkmarkScale: new Animated.Value(0),
      mounted: false,
      hasError: false,
      isValid: true,
      validationTriggered: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { checked = false, onAnalytics, name } = this.props;
    
    this.setState({ 
      mounted: true,
      checked: checked || false 
    });
    
    // Initialize animations
    this.state.animatedValue.setValue(checked ? 1 : 0);
    this.state.checkmarkScale.setValue(checked ? 1 : 0);
    
    if (onAnalytics) {
      onAnalytics('checkbox_mount', {
        timestamp: new Date(),
        checked: checked || false,
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateCheckbox(checked || false);
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: ICheckBoxNativeProps): void {
    const { checked, onValidation, onAnalytics, name } = this.props;
    const { checked: prevChecked } = this.state;

    // Validate when checked value changes
    if (checked !== prevChecked && onValidation) {
      this.validateCheckbox(checked || false);
    }

    // Track analytics when value changes
    if (checked !== prevChecked && onAnalytics) {
      onAnalytics('checkbox_change', {
        timestamp: new Date(),
        checked: checked || false,
        fieldName: name,
        action: 'value_change',
      });
    }

    // Animate when checked value changes
    if (checked !== prevChecked) {
      this.setState({ checked: checked || false });
      
      Animated.parallel([
        Animated.timing(this.state.animatedValue, {
          toValue: checked ? 1 : 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(this.state.checkmarkScale, {
          toValue: checked ? 1 : 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }

  /**
   * Validate checkbox
   */
  private validateCheckbox = (checked: boolean): void => {
    const { onValidation, onFormChange, name } = this.props;

    if (onValidation) {
      const validation = onValidation(checked);

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, checked);
      }
    }
  };

  /**
   * Handle checkbox toggle
   */
  private handleToggle = (): void => {
    const { checked = false, onChange, disabled, onAnalytics, name, onFormChange } = this.props;

    if (disabled) return;

    const newValue = !checked;
    
    if (onChange) {
      // Create a mock event for compatibility
      const mockEvent = {
        target: { checked: newValue },
        preventDefault: () => {},
        stopPropagation: () => {},
      } as any;
      
      onChange(mockEvent);
    }

    if (onAnalytics) {
      onAnalytics('checkbox_user_change', {
        timestamp: new Date(),
        checked: newValue,
        fieldName: name,
        action: 'user_change',
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, newValue);
    }

    // Validate the new value
    this.validateCheckbox(newValue);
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
    const { disabled, enableFocusManagement, onAnalytics, name, onFocus } = this.props;

    if (disabled) return;

    this.setState({ isFocused: true });

    if (enableFocusManagement) {
      if (onAnalytics) {
        onAnalytics('checkbox_focus', {
          timestamp: new Date(),
          checked: this.state.checked,
          fieldName: name,
          action: 'focused',
        });
      }
    }

    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

    this.setState({ isFocused: false });

    if (enableFocusManagement) {
      if (onAnalytics) {
        onAnalytics('checkbox_blur', {
          timestamp: new Date(),
          checked: this.state.checked,
          fieldName: name,
          action: 'blurred',
        });
      }
    }

    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ICheckBoxNativeState> {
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
    const { isHovered, isFocused, hasError } = this.state;

    const containerStyles = getCheckBoxContainerStyles(disabled);
    const stateStyles = getCheckBoxStateStyles(isHovered, isFocused, disabled, hasError);

    return {
      ...checkBoxNativeStyles.checkBoxContainer,
      ...containerStyles,
      ...stateStyles,
    };
  };

  /**
   * Get wrapper styles
   */
  private getWrapperStyles = () => {
    const { disabled = false } = this.props;
    const { isFocused, hasError } = this.state;

    return getCheckBoxWrapperStyles(disabled, hasError, isFocused);
  };

  /**
   * Get visual styles
   */
  private getVisualStyles = () => {
    const { size = 'md', disabled = false } = this.props;
    const { checked, hasError, isFocused } = this.state;

    return getCheckBoxVisualStyles(size, checked, disabled, hasError, isFocused);
  };

  /**
   * Get checkmark styles
   */
  private getCheckmarkStyles = () => {
    const { size = 'md' } = this.props;
    const { checked } = this.state;

    return getCheckBoxCheckmarkStyles(size, checked);
  };

  /**
   * Get label styles
   */
  private getLabelStyles = () => {
    const { size = 'md', disabled = false } = this.props;

    return getCheckBoxLabelStyles(size, disabled);
  };

  /**
   * Render checkbox visual
   */
  private renderVisual = (): React.ReactNode => {
    const visualStyles = this.getVisualStyles();
    const checkmarkStyles = this.getCheckmarkStyles();

    return (
      <Animated.View style={visualStyles}>
        <Animated.View
          style={[
            checkmarkStyles,
            {
              transform: [{ scale: this.state.checkmarkScale }],
            },
          ]}
        />
      </Animated.View>
    );
  };

  /**
   * Render checkbox label
   */
  private renderLabel = (): React.ReactNode => {
    const { label } = this.props;

    if (!label) return null;

    const labelStyles = this.getLabelStyles();

    return (
      <Text style={labelStyles}>
        {label}
      </Text>
    );
  };

  /**
   * Render error message
   */
  private renderError = (): React.ReactNode => {
    const { errorMessage } = this.state;

    if (!errorMessage) return null;

    return (
      <Text style={checkBoxNativeStyles.checkBoxError}>
        {errorMessage}
      </Text>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View style={checkBoxNativeStyles.checkBoxLoading} testID={testId}>
        <View style={checkBoxNativeStyles.checkBoxLoadingPlaceholder} />
      </View>
    );
  };

  /**
   * Render custom checkbox (for iOS)
   */
  private renderCustomCheckBox = (): React.ReactNode => {
    const { disabled = false } = this.props;
    const { isHovered, isFocused } = this.state;

    const wrapperStyles = this.getWrapperStyles();

    return (
      <TouchableOpacity
        onPress={this.handleToggle}
        onPressIn={this.handlePressIn}
        onPressOut={this.handlePressOut}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={disabled}
        style={wrapperStyles}
        activeOpacity={0.8}
      >
        {this.renderVisual()}
        {this.renderLabel()}
      </TouchableOpacity>
    );
  };

  /**
   * Render native checkbox (for Android)
   */
  private renderNativeCheckBox = (): React.ReactNode => {
    const { checked = false, disabled = false, onAnalytics, name } = this.props;

    return (
      <View style={this.getWrapperStyles()}>
        <RNCheckBox
          value={checked}
          onValueChange={(value: boolean) => {
            // Create a mock event for compatibility
            const mockEvent = {
              target: { checked: value },
              preventDefault: () => {},
              stopPropagation: () => {},
            } as any;
            
            if (this.props.onChange) {
              this.props.onChange(mockEvent);
            }
            
            if (onAnalytics) {
              onAnalytics('checkbox_native_change', {
                timestamp: new Date(),
                checked: value,
                fieldName: name,
                action: 'native_changed',
              });
            }
            
            this.setState({ checked: value });
            this.validateCheckbox(value);
          }}
          disabled={disabled}
        />
        {this.renderLabel()}
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    const { label, testId } = this.props;

    return (
      <View
        style={[
          checkBoxNativeStyles.checkBoxErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="CheckBox Error"
        accessibilityLiveRegion="polite"
        testID={testId}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          CheckBox Error
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          CheckBox encountered an error. Please check console for details.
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
    const { hasError, mounted } = this.state;
    const {
      label,
      className,
      testId = 'checkbox',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      enableFocusManagement,
      // Style props are handled separately
      style,
      theme,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

    // Error boundary fallback
    if (hasError) {
      return this.renderErrorFallback();
    }

    // Loading state
    if (!mounted) {
      return this.renderLoading();
    }

    // Determine which checkbox to use based on platform
    const useCustomCheckBox = Platform.OS === 'ios';

    return (
      <View
        style={containerStyles}
        accessible={true}
        accessibilityLabel={accessibilityLabel || (label ? `Checkbox: ${label}` : 'Checkbox')}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'checkbox'}
        accessibilityState={{
          disabled: this.props.disabled,
          checked: this.state.checked,
        }}
        testID={testId}
        {...restProps}
      >
        {useCustomCheckBox ? this.renderCustomCheckBox() : this.renderNativeCheckBox()}
        {this.renderError()}

        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <View style={checkBoxNativeStyles.checkBoxFocusIndicator} />
        )}

        {/* Accessibility Announcements */}
        {this.state.hasError && this.state.errorMessage && (
          <View
            style={checkBoxNativeStyles.checkBoxSrOnly}
            accessible={true}
            accessibilityRole="status"
            accessibilityLiveRegion="polite"
          >
            <Text>{`Error: ${this.state.errorMessage}`}</Text>
          </View>
        )}
      </View>
    );
  }
}

export default CheckBox;
