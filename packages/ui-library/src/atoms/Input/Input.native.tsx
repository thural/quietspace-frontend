/**
 * Input Native Component
 *
 * React Native + Unistyles implementation of Input component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  TextInput,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Platform,
  Keyboard,
  Dimensions,
} from 'react-native';
import { createStyleSheet, UnistylesRuntime } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseInputProps } from './interfaces/IInput.base';
import type { IInteractiveInputProps } from './interfaces/IInput.interactive';
import type { IValidatedInputProps } from './interfaces/IInput.validated';
import { inputNativeStyles, getInputSizeStyles, getInputVariantStyles, getInputStateStyles, getPlatformSpecificStyles, getAccessibilityStyles } from './Input.native.styles';

/**
 * Native Input Component Props
 * Combines Base + Interactive + Validation features for React Native platform
 */
export interface IInputNativeProps extends
    IBaseInputProps,
    IInteractiveInputProps,
    IValidatedInputProps {
  // Inherits ALL functionality from base interfaces
  // Additional native-specific props
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
  clearButtonMode?: 'never' | 'while-editing' | 'unless-editing' | 'always';
  enablesReturnKeyAutomatically?: boolean;
  keyboardAppearance?: 'default' | 'light' | 'dark';
  selectionColor?: string;
  textContentType?: 'none' | 'URL' | 'addressCity' | 'addressCityAndState' | 'addressState' | 'countryName' | 'creditCardNumber' | 'creditCardSecurityCode' | 'creditCardExpiration' | 'creditCardExpirationMonth' | 'creditCardExpirationYear' | 'creditCardType' | 'emailAddress' | 'familyName' | 'fullStreetAddress' | 'givenName' | 'jobTitle' | 'location' | 'middleName' | 'name' | 'namePrefix' | 'nameSuffix' | 'newPassword' | 'nickname' | 'oneTimeCode' | 'organizationName' | 'password' | 'postalCode' | 'streetAddressLine1' | 'streetAddressLine2' | 'sublocality' | 'telephoneNumber' | 'username';
  autoComplete?: 'off' | 'username' | 'password' | 'email';
  importantForAutofill?: 'auto' | 'no' | 'noExcludeDescendants' | 'yes' | 'yesExcludeDescendants';
  showSoftInputOnFocus?: boolean;
  spellCheck?: boolean;
  autoCorrect?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'ascii-capable' | 'numbers-and-punctuation' | 'url' | 'number-pad' | 'decimal-pad';
  numberOfLines?: number;
  editable?: boolean;
  cursorColor?: string;
  placeholderTextColor?: string;
  selection?: { start: number; end: number };
  onSelectionChange?: (event: any) => void;
  onSubmitEditing?: (event: any) => void;
  onContentSizeChange?: (event: any) => void;
  onScroll?: (event: any) => void;
}

/**
 * Native Input Component State
 */
interface IInputNativeState extends IBaseComponentState {
  isFocused: boolean;
  showPassword: boolean;
  characterCount: number;
  isValid: boolean;
  hasError: boolean;
  errorMessage?: string;
  isAnimating: boolean;
  keyboardHeight: number;
  screenHeight: number;
  isRTL: boolean;
  highContrast: boolean;
  largeText: boolean;
}

/**
 * Input Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Input extends BaseClassComponent<IInputNativeProps, IInputNativeState> {
  static displayName = 'Input';

  private inputRef = useRef<TextInput>(null);
  private animatedValue = useRef(new Animated.Value(0)).current;
  private shakeAnimation = useRef(new Animated.Value(0)).current;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IInputNativeState> {
    return {
      isFocused: false,
      showPassword: false,
      characterCount: 0,
      isValid: true,
      hasError: false,
      isAnimating: false,
      keyboardHeight: 0,
      screenHeight: Dimensions.get('window').height,
      isRTL: false,
      highContrast: false,
      largeText: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    this.checkAccessibilitySettings();
    
    const { onAnalytics, name } = this.props;
    
    if (onAnalytics) {
      onAnalytics('input_mount', {
        timestamp: new Date(),
        fieldName: name,
        action: 'mounted',
      });
    }
  }

  /**
   * Component will unmount
   */
  componentWillUnmount(): void {
    this.removeEventListeners();
  }

  /**
   * Setup event listeners
   */
  private setupEventListeners = (): void => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', this.handleKeyboardShow);
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', this.handleKeyboardHide);
    const dimensionsChangeListener = Dimensions.addEventListener('change', this.handleDimensionsChange);

    // Store listeners for cleanup
    this.keyboardListeners = { keyboardDidShowListener, keyboardDidHideListener, dimensionsChangeListener };
  };

  /**
   * Remove event listeners
   */
  private removeEventListeners = (): void => {
    if (this.keyboardListeners) {
      this.keyboardListeners.keyboardDidShowListener?.remove();
      this.keyboardListeners.keyboardDidHideListener?.remove();
      this.keyboardListeners.dimensionsChangeListener?.remove();
    }
  };

  /**
   * Check accessibility settings
   */
  private checkAccessibilitySettings = (): void => {
    // Check for high contrast and large text preferences
    // This would integrate with device accessibility settings
    const { select } = UnistylesRuntime;
    const theme = select('theme');
    
    this.setState({
      highContrast: theme?.accessibility?.highContrast || false,
      largeText: theme?.accessibility?.largeText || false,
      isRTL: theme?.direction === 'rtl',
    });
  };

  /**
   * Handle keyboard show
   */
  private handleKeyboardShow = (event: any): void => {
    this.setState({
      keyboardHeight: event.endCoordinates.height,
    });
  };

  /**
   * Handle keyboard hide
   */
  private handleKeyboardHide = (): void => {
    this.setState({
      keyboardHeight: 0,
    });
  };

  /**
   * Handle dimensions change
   */
  private handleDimensionsChange = ({ window }: { window: { width: number; height: number } }): void => {
    this.setState({
      screenHeight: window.height,
    });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { onFocus, onAnalytics, name, enableFocusManagement } = this.props;

    this.setState({ isFocused: true });
    this.animateFocus();

    if (onFocus) {
      onFocus({} as any);
    }

    if (onAnalytics) {
      onAnalytics('input_focus', {
        timestamp: new Date(),
        fieldName: name,
        action: 'focused',
      });
    }

    if (enableFocusManagement) {
      // Focus management logic for screen readers
      this.announceToScreenReader('Input focused');
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { onBlur, onAnalytics, name, onValidation, enableFocusManagement } = this.props;

    this.setState({ isFocused: false });
    this.animateBlur();

    // Validate on blur
    if (onValidation) {
      this.validateInput();
    }

    if (onBlur) {
      onBlur({} as any);
    }

    if (onAnalytics) {
      onAnalytics('input_blur', {
        timestamp: new Date(),
        fieldName: name,
        action: 'blurred',
      });
    }

    if (enableFocusManagement) {
      this.announceToScreenReader('Input lost focus');
    }
  };

  /**
   * Handle text change
   */
  private handleTextChange = (text: string): void => {
    const { onChangeText, onChange, onAnalytics, name, maxLength, showCharacterCount } = this.props;

    // Enforce max length
    if (maxLength && text.length > maxLength) {
      text = text.substring(0, maxLength);
    }

    this.setState({
      characterCount: text.length,
    });

    if (onChangeText) {
      onChangeText(text);
    }

    if (onChange) {
      onChange({ target: { value: text } } as any);
    }

    if (onAnalytics) {
      onAnalytics('input_change', {
        timestamp: new Date(),
        fieldName: name,
        value: text,
        characterCount: text.length,
        action: 'changed',
      });
    }

    // Real-time validation
    if (this.state.isFocused) {
      this.validateInput(text);
    }
  };

  /**
   * Handle submit editing
   */
  private handleSubmitEditing = (): void => {
    const { onSubmitEditing, onAnalytics, name } = this.props;

    if (onSubmitEditing) {
      onSubmitEditing({} as any);
    }

    if (onAnalytics) {
      onAnalytics('input_submit', {
        timestamp: new Date(),
        fieldName: name,
        action: 'submitted',
      });
    }
  };

  /**
   * Handle clear button press
   */
  private handleClearPress = (): void => {
    const { onChangeText, onChange, onAnalytics, name } = this.props;

    this.setState({
      characterCount: 0,
    });

    if (onChangeText) {
      onChangeText('');
    }

    if (onChange) {
      onChange({ target: { value: '' } } as any);
    }

    if (onAnalytics) {
      onAnalytics('input_clear', {
        timestamp: new Date(),
        fieldName: name,
        action: 'cleared',
      });
    }

    // Focus back to input
    if (this.inputRef.current) {
      this.inputRef.current.focus();
    }
  };

  /**
   * Handle password visibility toggle
   */
  private handlePasswordToggle = (): void => {
    const { onAnalytics, name } = this.props;

    this.setState(prevState => ({
      showPassword: !prevState.showPassword,
    }));

    if (onAnalytics) {
      onAnalytics('input_password_toggle', {
        timestamp: new Date(),
        fieldName: name,
        action: 'password_toggled',
      });
    }
  };

  /**
   * Validate input
   */
  private validateInput = (value?: string): void => {
    const { onValidation, required, minLength, maxLength, pattern } = this.props;
    const currentValue = value || this.props.value || '';

    if (!onValidation) return;

    const validation = onValidation({
      value: currentValue,
      required,
      minLength,
      maxLength,
      pattern,
    });

    this.setState({
      isValid: validation.isValid,
      hasError: validation.hasError || !validation.isValid,
      errorMessage: validation.error,
    });

    // Animate error if validation fails
    if (!validation.isValid) {
      this.animateError();
    }
  };

  /**
   * Animate focus
   */
  private animateFocus = (): void => {
    Animated.timing(this.animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  /**
   * Animate blur
   */
  private animateBlur = (): void => {
    Animated.timing(this.animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  /**
   * Animate error shake
   */
  private animateError = (): void => {
    Animated.sequence([
      Animated.timing(this.shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(this.shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(this.shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(this.shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  /**
   * Announce to screen reader
   */
  private announceToScreenReader = (message: string): void => {
    // This would integrate with screen reader APIs
    // For now, we'll use accessibilityLabel updates
    if (Platform.OS === 'ios') {
      // iOS screen reader announcement
    } else if (Platform.OS === 'android') {
      // Android TalkBack announcement
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { size = 'md', variant = 'outlined', disabled, fullWidth } = this.props;
    const { isFocused, hasError, isRTL, highContrast, largeText } = this.state;

    const sizeStyles = getInputSizeStyles(size);
    const variantStyles = getInputVariantStyles(variant);
    const stateStyles = getInputStateStyles(hasError ? 'error' : isFocused ? 'focused' : 'default');
    const platformStyles = getPlatformSpecificStyles();
    const accessibilityStyles = getAccessibilityStyles(highContrast, largeText);

    return {
      ...inputNativeStyles.inputContainer,
      ...sizeStyles.container,
      ...variantStyles,
      ...stateStyles,
      ...platformStyles.input,
      ...accessibilityStyles,
      ...(disabled && inputNativeStyles.inputContainerDisabled),
      ...(fullWidth && inputNativeStyles.fullWidth),
      ...(isRTL && inputNativeStyles.rtl),
    };
  };

  /**
   * Get input styles
   */
  private getInputStyles = () => {
    const { size = 'md', multiline, disabled } = this.props;
    const { isRTL, highContrast, largeText } = this.state;

    const sizeStyles = getInputSizeStyles(size);
    const platformStyles = getPlatformSpecificStyles();
    const accessibilityStyles = getAccessibilityStyles(highContrast, largeText);

    return {
      ...inputNativeStyles.input,
      ...sizeStyles.text,
      ...platformStyles.input,
      ...accessibilityStyles,
      ...(multiline && inputNativeStyles.inputMultiline),
      ...(disabled && inputNativeStyles.inputDisabled),
      ...(isRTL && inputNativeStyles.rtlText),
    };
  };

  /**
   * Render label
   */
  private renderLabel = (): React.ReactNode => {
    const { label, required, disabled } = this.props;

    if (!label) return null;

    return (
      <Text
        style={[
          inputNativeStyles.label,
          required && inputNativeStyles.labelRequired,
          disabled && inputNativeStyles.labelDisabled,
        ]}
        accessible={true}
        accessibilityRole="text"
      >
        {label}
        {required && ' *'}
      </Text>
    );
  };

  /**
   * Render helper text
   */
  private renderHelperText = (): React.ReactNode => {
    const { helperText } = this.props;
    const { hasError, errorMessage } = this.state;

    if (!helperText && !hasError) return null;

    const text = hasError ? errorMessage : helperText;
    const isError = hasError && errorMessage;

    return (
      <Text
        style={[
          inputNativeStyles.helperText,
          isError && inputNativeStyles.helperTextError,
        ]}
        accessible={true}
        accessibilityRole="text"
      >
        {text}
      </Text>
    );
  };

  /**
   * Render character count
   */
  private renderCharacterCount = (): React.ReactNode => {
    const { showCharacterCount, maxLength } = this.props;
    const { characterCount, hasError } = this.state;

    if (!showCharacterCount || !maxLength) return null;

    const isError = characterCount > maxLength;

    return (
      <Text
        style={[
          inputNativeStyles.characterCount,
          isError && inputNativeStyles.characterCountError,
        ]}
        accessible={true}
        accessibilityRole="text"
        accessibilityLabel={`${characterCount} of ${maxLength} characters`}
      >
        {characterCount} / {maxLength}
      </Text>
    );
  };

  /**
   * Render clear button
   */
  private renderClearButton = (): React.ReactNode => {
    const { clearButtonMode, disabled } = this.props;
    const { characterCount } = this.state;

    if (!clearButtonMode || clearButtonMode === 'never' || disabled || characterCount === 0) {
      return null;
    }

    return (
      <TouchableOpacity
        style={inputNativeStyles.clearButton}
        onPress={this.handleClearPress}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Clear input"
      >
        <Text>✕</Text>
      </TouchableOpacity>
    );
  };

  /**
   * Render password toggle
   */
  private renderPasswordToggle = (): React.ReactNode => {
    const { secureTextEntry, disabled } = this.props;
    const { showPassword } = this.state;

    if (!secureTextEntry || disabled) return null;

    return (
      <TouchableOpacity
        style={inputNativeStyles.passwordToggle}
        onPress={this.handlePasswordToggle}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
      >
        <Text>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
      </TouchableOpacity>
    );
  };

  /**
   * Render loading indicator
   */
  private renderLoadingIndicator = (): React.ReactNode => {
    const { loading, disabled } = this.props;

    if (!loading || disabled) return null;

    return (
      <ActivityIndicator
        style={inputNativeStyles.loadingIndicator}
        size="small"
        accessible={true}
        accessibilityRole="progressbar"
        accessibilityLabel="Loading"
      />
    );
  };

  /**
   * Render adornments
   */
  private renderAdornments = (): React.ReactNode => {
    const { startAdornment, endAdornment } = this.props;

    return (
      <>
        {startAdornment && (
          <View style={inputNativeStyles.startAdornment}>
            {startAdornment}
          </View>
        )}
        {endAdornment && (
          <View style={inputNativeStyles.endAdornment}>
            {endAdornment}
          </View>
        )}
      </>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      value,
      placeholder,
      multiline,
      numberOfLines,
      editable,
      disabled,
      secureTextEntry,
      keyboardType,
      returnKeyType,
      clearButtonMode,
      enablesReturnKeyAutomatically,
      keyboardAppearance,
      selectionColor,
      placeholderTextColor,
      cursorColor,
      selection,
      onSelectionChange,
      onSubmitEditing,
      onContentSizeChange,
      onScroll,
      testId,
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      autoCapitalize,
      autoCorrect,
      autoComplete,
      spellCheck,
      textContentType,
      importantForAutofill,
      showSoftInputOnFocus,
    } = this.props;

    const { isFocused, hasError, errorMessage } = this.state;

    return (
      <View
        style={this.getContainerStyles()}
        accessible={true}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'textbox'}
        accessibilityState={{
          disabled: disabled || false,
          busy: this.props.loading || false,
          invalid: hasError,
        }}
        accessibilityValue={{
          text: value || '',
        }}
        testID={testId}
      >
        {this.renderLabel()}
        
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {this.renderAdornments()}
          
          <TextInput
            ref={this.inputRef}
            style={this.getInputStyles()}
            value={value}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor}
            multiline={multiline}
            numberOfLines={numberOfLines}
            editable={!disabled && editable}
            secureTextEntry={secureTextEntry && !this.state.showPassword}
            keyboardType={keyboardType}
            returnKeyType={returnKeyType}
            enablesReturnKeyAutomatically={enablesReturnKeyAutomatically}
            keyboardAppearance={keyboardAppearance}
            selectionColor={selectionColor}
            cursorColor={cursorColor}
            selection={selection}
            autoCapitalize={autoCapitalize}
            autoCorrect={autoCorrect}
            autoComplete={autoComplete}
            spellCheck={spellCheck}
            textContentType={textContentType}
            importantForAutofill={importantForAutofill}
            showSoftInputOnFocus={showSoftInputOnFocus}
            onChangeText={this.handleTextChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            onSubmitEditing={this.handleSubmitEditing}
            onSelectionChange={onSelectionChange}
            onContentSizeChange={onContentSizeChange}
            onScroll={onScroll}
            accessible={true}
            accessibilityLabel={accessibilityLabel}
            accessibilityHint={accessibilityHint}
            accessibilityRole={accessibilityRole || 'textbox'}
            testID={`${testId}-input`}
          />
          
          {this.renderClearButton()}
          {this.renderPasswordToggle()}
          {this.renderLoadingIndicator()}
        </View>
        
        {this.renderHelperText()}
        {this.renderCharacterCount()}
      </View>
    );
  }

  // Private property to store keyboard listeners
  private keyboardListeners?: {
    keyboardDidShowListener?: any;
    keyboardDidHideListener?: any;
    dimensionsChangeListener?: any;
  };
}

export default Input;
