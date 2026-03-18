/**
 * Divider Native Component
 *
 * React Native + Unistyles implementation of Divider component with comprehensive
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
  Dimensions,
  Platform,
  Text,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IDividerProps } from './interfaces/IDivider';
import { 
  dividerNativeStyles, 
  getDividerOrientationStyles, 
  getDividerVariantStyles, 
  getDividerSizeStyles,
  getDividerThicknessStyles,
  getDividerColorStyles,
  getDividerLengthStyles,
  getDividerContainerStyles,
  getDividerLabelContainerStyles,
  getDividerLabelStyles,
  getDividerLabelTextStyles,
  getDividerLineStyles,
  getDividerStateStyles,
  getResponsiveDividerStyles
} from './Divider.native.styles';

/**
 * Native Divider Component Props
 * Extends IDividerProps for React Native platform
 */
export interface IDividerNativeProps extends IDividerProps {
  // Inherits ALL functionality from IDividerProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Divider Component State
 */
interface IDividerNativeState extends IBaseComponentState {
  isHovered: boolean;
  isFocused: boolean;
  hasError: boolean;
  error?: Error | null;
  errorInfo?: any;
  screenWidth: number;
  screenHeight: number;
  animatedValue: Animated.Value;
}

/**
 * Divider Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Divider extends BaseClassComponent<IDividerNativeProps, IDividerNativeState> {
  static displayName = 'Divider';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IDividerNativeState> {
    return {
      isHovered: false,
      isFocused: false,
      hasError: false,
      error: null,
      errorInfo: null,
      screenWidth: Dimensions.get('window').width,
      screenHeight: Dimensions.get('window').height,
      animatedValue: new Animated.Value(1),
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    
    const { onAnalytics, name } = this.props;
    
    if (onAnalytics) {
      onAnalytics('divider_mount', {
        timestamp: new Date(),
        dividerName: name,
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
   * Handle press
   */
  private handlePress = (): void => {
    const { onClick, onAnalytics, name, disabled } = this.props;

    if (disabled) return;

    if (onClick) {
      onClick({} as any);
    }

    if (onAnalytics) {
      onAnalytics('divider_press', {
        timestamp: new Date(),
        dividerName: name,
        action: 'pressed',
      });
    }

    // Animate press
    Animated.sequence([
      Animated.timing(this.state.animatedValue, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.state.animatedValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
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
    const { disabled } = this.props;

    if (disabled) return;

    this.setState({ isHovered: false });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { onFocus, disabled } = this.props;

    if (disabled) return;

    this.setState({ isFocused: true });

    if (onFocus) {
      onFocus({} as any);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });

    if (onBlur) {
      onBlur({} as any);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { onMouseEnter, disabled } = this.props;

    if (disabled) return;

    this.setState({ isHovered: true });

    if (onMouseEnter) {
      onMouseEnter({} as any);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { onMouseLeave } = this.props;

    this.setState({ isHovered: false });

    if (onMouseLeave) {
      onMouseLeave({} as any);
    }
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IDividerNativeState> {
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
   * Get divider styles
   */
  private getDividerStyles = () => {
    const { 
      orientation = 'horizontal',
      dividerVariant = 'solid',
      thickness = 1,
      color,
      size = 'md',
      length,
      style
    } = this.props;

    const { isHovered, isFocused, hasError, screenWidth } = this.state;

    const orientationStyles = getDividerOrientationStyles(orientation);
    const variantStyles = getDividerVariantStyles(dividerVariant);
    const sizeStyles = getDividerSizeStyles(size, orientation);
    const thicknessStyles = getDividerThicknessStyles(thickness, orientation);
    const colorStyles = getDividerColorStyles(color);
    const lengthStyles = getDividerLengthStyles(length, orientation);
    const stateStyles = getDividerStateStyles(isHovered, isFocused, this.props.disabled, hasError);
    const responsiveStyles = getResponsiveDividerStyles(screenWidth);

    return {
      ...dividerNativeStyles.dividerBase,
      ...orientationStyles,
      ...variantStyles,
      ...sizeStyles,
      ...thicknessStyles,
      ...colorStyles,
      ...lengthStyles,
      ...stateStyles,
      ...responsiveStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { 
      orientation = 'horizontal',
      length,
      style
    } = this.props;

    const containerStyles = getDividerContainerStyles(orientation, length);

    return {
      ...containerStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get label container styles
   */
  private getLabelContainerStyles = () => {
    const { 
      orientation = 'horizontal',
      labelPosition = 'center',
      style
    } = this.props;

    const labelContainerStyles = getDividerLabelContainerStyles(orientation, labelPosition);

    return {
      ...dividerNativeStyles.dividerLabelContainer,
      ...labelContainerStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get label styles
   */
  private getLabelStyles = () => {
    const { 
      orientation = 'horizontal',
      labelSpacing,
      style
    } = this.props;

    const labelStyles = getDividerLabelStyles(orientation, labelSpacing);

    return {
      ...dividerNativeStyles.dividerLabel,
      ...labelStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get label text styles
   */
  private getLabelTextStyles = () => {
    const { 
      orientation = 'horizontal',
      style
    } = this.props;

    const labelTextStyles = getDividerLabelTextStyles(orientation);

    return {
      ...dividerNativeStyles.dividerLabelText,
      ...labelTextStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get line styles
   */
  private getLineStyles = (hasLabel: boolean = false) => {
    const { 
      orientation = 'horizontal',
      labelPosition = 'center',
      style
    } = this.props;

    const lineStyles = getDividerLineStyles(hasLabel, orientation, labelPosition);
    const dividerStyles = this.getDividerStyles();

    return {
      ...dividerStyles,
      ...lineStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Render divider with label
   */
  private renderDividerWithLabel = (): React.ReactNode => {
    const {
      orientation = 'horizontal',
      label,
      labelPosition = 'center',
    } = this.props;

    if (orientation === 'horizontal') {
      return (
        <View style={this.getLabelContainerStyles()}>
          {/* Left line */}
          {labelPosition !== 'left' && (
            <View style={this.getLineStyles(true)} />
          )}

          {/* Label */}
          <View style={this.getLabelStyles()}>
            <Text style={this.getLabelTextStyles()}>
              {label}
            </Text>
          </View>

          {/* Right line */}
          {labelPosition !== 'right' && (
            <View style={this.getLineStyles(true)} />
          )}
        </View>
      );
    } else {
      // Vertical orientation
      return (
        <View style={this.getLabelContainerStyles()}>
          {/* Top line */}
          {labelPosition !== 'top' && (
            <View style={this.getLineStyles(true)} />
          )}

          {/* Label */}
          <View style={this.getLabelStyles()}>
            <Text style={this.getLabelTextStyles()}>
              {label}
            </Text>
          </View>

          {/* Bottom line */}
          {labelPosition !== 'bottom' && (
            <View style={this.getLineStyles(true)} />
          )}
        </View>
      );
    }
  };

  /**
   * Render simple divider
   */
  private renderSimpleDivider = (): React.ReactNode => {
    return <View style={this.getDividerStyles()} />;
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    return (
      <View
        style={[
          dividerNativeStyles.dividerError,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Divider Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8 }}>
          Something went wrong
        </Text>
        <Text style={{ fontSize: 14, color: '#666' }}>
          Divider encountered an error. Please check the console for details.
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      label,
      decorative,
      onClick,
      disabled,
      testId = 'divider',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      // Style props are handled separately
      orientation,
      dividerVariant,
      thickness,
      color,
      size,
      length,
      labelPosition,
      labelSpacing,
      style,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

    // Error boundary fallback
    if (this.state.hasError) {
      return this.renderErrorFallback();
    }

    // If interactive, wrap in TouchableOpacity
    if (onClick) {
      return (
        <TouchableOpacity
          onPress={this.handlePress}
          onPressIn={this.handlePressIn}
          onPressOut={this.handlePressOut}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          disabled={disabled}
          accessible={true}
          accessibilityLabel={accessibilityLabel || 'Divider'}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole || 'button'}
          accessibilityState={{
            disabled: disabled,
          }}
          testID={testId}
          style={containerStyles}
          {...restProps}
        >
          {label ? this.renderDividerWithLabel() : this.renderSimpleDivider()}
        </TouchableOpacity>
      );
    }

    // Default divider
    return (
      <Animated.View
        style={[
          containerStyles,
          {
            opacity: this.state.animatedValue,
          },
        ]}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Divider'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={decorative ? 'presentation' : 'separator'}
        accessibilityState={{
          disabled: disabled,
        }}
        testID={testId}
        {...restProps}
      >
        {label ? this.renderDividerWithLabel() : this.renderSimpleDivider()}
      </Animated.View>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Divider;
