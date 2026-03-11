/**
 * Button Native Implementation
 *
 * Native-specific button using react-native-unistyles with StyleSheet.create.
 * Follows the styling boundary rule: only StyleSheet.create() in .native.tsx files.
 * Uses direct RN implementation for optimal native performance.
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import { nativeStyles } from './styles/Button.native.styles';

/**
 * Button component props interface (same as RSD version)
 */
export interface IButtonProps extends IBaseComponentProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onPress?: () => void;
  className?: string;
  testId?: string;
}

/**
 * Button component state interface (same as RSD version)
 */
export interface IButtonState extends IBaseComponentState {
  isPressed: boolean;
}

/**
 * Native Button Component
 *
 * Direct React Native implementation for optimal native performance.
 * Uses StyleSheet.create() from react-native-unistyles for styling.
 * Maintains the same props interface as RSD version for consistency.
 */
export class Button extends BaseClassComponent<IButtonProps, IButtonState> {
  static displayName = 'Button';

  /**
   * Get initial state for the button component
   */
  protected getInitialState(): Partial<IButtonState> {
    return {
      isPressed: false,
    };
  }

  /**
   * Handle button press
   */
  private handlePress = (): void => {
    const { onPress, disabled } = this.props;
    const { isPressed } = this.state;

    if (onPress && !disabled && !isPressed) {
      this.safeSetState({ isPressed: true });
      onPress();

      // Reset pressed state after animation
      setTimeout(() => {
        this.safeSetState({ isPressed: false });
      }, 150);
    }
  };

  /**
   * Get button styles based on props and state
   */
  private getButtonStyles = () => {
    const { variant = 'primary', size = 'md', disabled } = this.props;
    const { isPressed } = this.state;

    return [
      nativeStyles.button,
      nativeStyles[variant],
      nativeStyles[size],
      disabled && nativeStyles.disabled,
      isPressed && nativeStyles.pressed,
    ];
  };

  /**
   * Get text styles based on variant
   */
  private getTextStyles = () => {
    const { variant = 'primary' } = this.props;

    return [
      nativeStyles.text,
      nativeStyles[`${variant}Text`],
    ];
  };

  /**
   * Render the button content
   */
  protected renderContent(): React.ReactNode {
    const { children, disabled } = this.props;

    return (
      <TouchableOpacity
        style={this.getButtonStyles()}
        onPress={this.handlePress}
        disabled={disabled}
        testID={this.testId}
        accessibilityLabel={this.props['aria-label']}
        accessibilityRole="button"
      >
        <Text style={this.getTextStyles()}>
          {children}
        </Text>
      </TouchableOpacity>
    );
  }
}
