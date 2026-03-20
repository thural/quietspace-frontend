/**
 * Select Native Component
 *
 * React Native + Unistyles implementation of Select component with comprehensive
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
  Modal,
  FlatList,
  Platform,
  Picker as RNPicker,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ISelectProps, ISelectOption } from './interfaces/ISelect';
import { 
  selectNativeStyles, 
  getSelectContainerStyles, 
  getSelectWrapperStyles,
  getSelectInputStyles,
  getSelectArrowStyles,
  getSelectOptionStyles,
  getSelectHelperTextStyles,
  getSelectStateStyles
} from './Select.native.styles';

/**
 * Native Select Component Props
 * Extends ISelectProps for React Native platform
 */
export interface ISelectNativeProps extends ISelectProps {
  // Inherits ALL functionality from ISelectProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Select Component State
 */
interface ISelectNativeState extends IBaseComponentState {
  value: string;
  isFocused: boolean;
  isOpen: boolean;
  animatedValue: Animated.Value;
  mounted: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
  touched: boolean;
}

/**
 * Select Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Select extends BaseClassComponent<ISelectNativeProps, ISelectNativeState> {
  static displayName = 'Select';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ISelectNativeState> {
    return {
      value: '',
      isFocused: false,
      isOpen: false,
      animatedValue: new Animated.Value(0),
      mounted: false,
      hasError: false,
      isValid: true,
      validationTriggered: false,
      touched: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { value, defaultValue, onAnalytics, name } = this.props;
    
    this.setState({ 
      mounted: true,
      value: value || defaultValue || '' 
    });
    
    if (onAnalytics) {
      onAnalytics('select_mount', {
        timestamp: new Date(),
        value: value || defaultValue || '',
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateSelect(value || defaultValue || '');
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: ISelectNativeProps): void {
    const { value, onValidation, onAnalytics, name } = this.props;
    const { value: prevValue } = prevProps;

    // Validate when value changes
    if (value !== prevValue && onValidation) {
      this.validateSelect(value || '');
    }

    // Track analytics when value changes
    if (value !== prevValue && onAnalytics) {
      onAnalytics('select_change', {
        timestamp: new Date(),
        value: value || '',
        fieldName: name,
        action: 'value_change',
      });
    }

    // Update state when value changes
    if (value !== prevValue) {
      this.setState({ value: value || '' });
    }
  }

  /**
   * Validate select
   */
  private validateSelect = (value: string): void => {
    const { onValidation, onFormChange, name, required } = this.props;

    if (onValidation) {
      const validation = onValidation(value);

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, value);
      }
    } else if (required && !value) {
      // Basic required validation
      this.setState({
        isValid: false,
        hasError: true,
        errorMessage: 'This field is required',
        validationTriggered: true,
      });
    }
  };

  /**
   * Handle select press
   */
  private handleSelectPress = (): void => {
    const { disabled } = this.props;

    if (disabled) return;

    this.setState(prevState => ({ isOpen: !prevState.isOpen }));
  };

  /**
   * Handle option selection
   */
  private handleOptionSelect = (option: ISelectOption): void => {
    if (option.disabled) return;

    const { onChange, onAnalytics, name, onFormChange } = this.props;

    this.setState({ 
      value: option.value, 
      isOpen: false, 
      touched: true 
    });

    this.validateSelect(option.value);

    // Create synthetic change event
    const syntheticEvent = {
      target: { value: option.value }
    } as any;

    if (onChange) {
      onChange(syntheticEvent);
    }

    if (onAnalytics) {
      onAnalytics('select_user_change', {
        timestamp: new Date(),
        value: option.value,
        fieldName: name,
        action: 'user_change',
      });
    }

    // Update form if integrated
    if (onFormChange && name) {
      onFormChange(name, option.value);
    }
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
        onAnalytics('select_focus', {
          timestamp: new Date(),
          value: this.state.value,
          fieldName: name,
          action: 'focused',
        });
      }
    }

    if (onFocus) {
      onFocus({} as any);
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
        onAnalytics('select_blur', {
          timestamp: new Date(),
          value: this.state.value,
          fieldName: name,
          action: 'blurred',
        });
      }
    }

    if (onBlur) {
      onBlur({} as any);
    }
  };

  /**
   * Handle modal close
   */
  private handleModalClose = (): void => {
    this.setState({ isOpen: false });
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ISelectNativeState> {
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
    const { isFocused, hasError } = this.state;

    const containerStyles = getSelectContainerStyles(disabled);
    const stateStyles = getSelectStateStyles(false, isFocused, disabled, hasError);

    return {
      ...selectNativeStyles.selectContainer,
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

    return getSelectWrapperStyles(disabled, hasError, isFocused);
  };

  /**
   * Get input styles
   */
  private getInputStyles = () => {
    const { size = 'md', disabled = false } = this.props;
    const { isFocused, hasError } = this.state;

    return getSelectInputStyles(size, isFocused, disabled, hasError);
  };

  /**
   * Get arrow styles
   */
  private getArrowStyles = () => {
    const { size = 'md', disabled = false } = this.props;
    const { isOpen } = this.state;

    return getSelectArrowStyles(size, disabled, isOpen);
  };

  /**
   * Get selected option label
   */
  private getSelectedLabel = (): string => {
    const { options, placeholder } = this.props;
    const { value } = this.state;

    const selectedOption = options.find(option => option.value === value);
    return selectedOption ? selectedOption.label : (placeholder || '');
  };

  /**
   * Render select input
   */
  private renderSelectInput = (): React.ReactNode => {
    const { disabled = false } = this.props;
    const { isFocused } = this.state;
    const selectedLabel = this.getSelectedLabel();

    const inputStyles = this.getInputStyles();
    const arrowStyles = this.getArrowStyles();

    return (
      <TouchableOpacity
        onPress={this.handleSelectPress}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={disabled}
        style={inputStyles}
        activeOpacity={0.8}
      >
        <Text style={{ flex: 1, color: disabled ? ColorTokens.textSecondary : ColorTokens.textPrimary }}>
          {selectedLabel}
        </Text>
        <View style={arrowStyles} />
      </TouchableOpacity>
    );
  };

  /**
   * Render select option
   */
  private renderOption = ({ item }: { item: ISelectOption }) => {
    const { value } = this.state;
    const optionStyles = getSelectOptionStyles(value === item.value, item.disabled);

    return (
      <TouchableOpacity
        onPress={() => this.handleOptionSelect(item)}
        disabled={item.disabled}
        style={optionStyles}
        activeOpacity={0.8}
      >
        <Text style={{ color: item.disabled ? ColorTokens.disabled : (value === item.value ? ColorTokens.white : ColorTokens.textPrimary) }}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  /**
   * Render dropdown modal
   */
  private renderDropdown = (): React.ReactNode => {
    const { options } = this.props;
    const { isOpen } = this.state;

    if (!isOpen) return null;

    return (
      <Modal
        visible={isOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={this.handleModalClose}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={{
            backgroundColor: ColorTokens.background,
            borderRadius: RadiusTokens.md,
            margin: SpacingTokens.lg,
            maxHeight: 300,
            width: '90%',
          }}>
            <FlatList
              data={options}
              renderItem={this.renderOption}
              keyExtractor={(item) => item.value}
              style={{ maxHeight: 250 }}
            />
          </View>
        </View>
      </Modal>
    );
  };

  /**
   * Render native picker (for Android)
   */
  private renderNativePicker = (): React.ReactNode => {
    const { value, options, disabled = false, onAnalytics, name } = this.props;

    return (
      <RNPicker
        selectedValue={value || this.state.value}
        onValueChange={(itemValue: string) => {
          this.setState({ value: itemValue, touched: true });
          this.validateSelect(itemValue);

          // Create synthetic change event
          const syntheticEvent = {
            target: { value: itemValue }
          } as any;

          if (this.props.onChange) {
            this.props.onChange(syntheticEvent);
          }

          if (onAnalytics) {
            onAnalytics('select_native_change', {
              timestamp: new Date(),
              value: itemValue,
              fieldName: name,
              action: 'native_changed',
            });
          }
        }}
        enabled={!disabled}
        style={this.getInputStyles()}
      >
        {options.map((option) => (
          <RNPicker.Item
            key={option.value}
            label={option.label}
            value={option.value}
            enabled={!option.disabled}
          />
        ))}
      </RNPicker>
    );
  };

  /**
   * Render helper text
   */
  private renderHelperText = (): React.ReactNode => {
    const { helperText } = this.props;
    const { errorMessage } = this.state;

    const text = errorMessage || helperText;
    if (!text) return null;

    const helperTextStyles = getSelectHelperTextStyles(!!errorMessage);

    return (
      <Text style={helperTextStyles}>
        {text}
      </Text>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View style={selectNativeStyles.selectLoading} testID={testId}>
        <View style={selectNativeStyles.selectLoadingPlaceholder} />
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View
        style={[
          selectNativeStyles.selectErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Select Error"
        accessibilityLiveRegion="polite"
        testID={testId}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          Select Error
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          Select encountered an error. Please check console for details.
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError, mounted } = this.state;
    const {
      options,
      className,
      testId = 'select',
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

    // Determine which select to use based on platform
    const useCustomSelect = Platform.OS === 'ios';

    return (
      <View
        style={containerStyles}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Select'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'combobox'}
        accessibilityState={{
          disabled: this.props.disabled,
        }}
        testID={testId}
        {...restProps}
      >
        {useCustomSelect ? (
          <>
            <View style={this.getWrapperStyles()}>
              {this.renderSelectInput()}
            </View>
            {this.renderDropdown()}
          </>
        ) : (
          this.renderNativePicker()
        )}
        {this.renderHelperText()}

        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <View style={selectNativeStyles.selectFocusIndicator} />
        )}

        {/* Accessibility Announcements */}
        {this.state.hasError && this.state.errorMessage && (
          <View
            style={selectNativeStyles.selectSrOnly}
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

export default Select;
