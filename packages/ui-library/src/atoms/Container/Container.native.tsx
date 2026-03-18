/**
 * Container Native Component
 *
 * React Native + Unistyles implementation of Container component with comprehensive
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
  PanResponder,
  Text,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IContainerProps } from './interfaces/IContainer';
import {
  containerNativeStyles,
  getContainerVariantStyles,
  getContainerSizeStyles,
  getContainerPaddingStyles,
  getContainerMarginStyles,
  getContainerAlignmentStyles,
  getContainerOverflowStyles,
  getContainerDimensionStyles,
  getContainerStateStyles,
  getContainerBackgroundStyles,
  getContainerBorderStyles,
  getContainerShadowStyles,
  getContainerInteractiveStyles,
  getResponsiveContainerStyles
} from './Container.native.styles';

/**
 * Native Container Component Props
 * Extends IContainerProps for React Native platform
 */
export interface IContainerNativeProps extends IContainerProps {
  // Inherits ALL functionality from IContainerProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Container Component State
 */
interface IContainerNativeState extends IBaseComponentState {
  isHovered: boolean;
  isFocused: boolean;
  hasError: boolean;
  error?: Error | null;
  errorInfo?: any;
  screenWidth: number;
  screenHeight: number;
  animatedValue: Animated.Value;
  isDragging: boolean;
  dragOffset: { x: number; y: number };
}

/**
 * Container Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Container extends BaseClassComponent<IContainerNativeProps, IContainerNativeState> {
  static displayName = 'Container';

  private panResponder: any;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IContainerNativeState> {
    return {
      isHovered: false,
      isFocused: false,
      hasError: false,
      error: null,
      errorInfo: null,
      screenWidth: Dimensions.get('window').width,
      screenHeight: Dimensions.get('window').height,
      animatedValue: new Animated.Value(1),
      isDragging: false,
      dragOffset: { x: 0, y: 0 },
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    this.setupPanResponder();

    const { onAnalytics, name } = this.props;

    if (onAnalytics) {
      onAnalytics('container_mount', {
        timestamp: new Date(),
        containerName: name,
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
   * Setup pan responder for drag functionality
   */
  private setupPanResponder = (): void => {
    const { draggable } = this.props;

    if (draggable) {
      this.panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: this.handleDragStart,
        onPanResponderMove: this.handleDragMove,
        onPanResponderRelease: this.handleDragEnd,
        onPanResponderTerminate: this.handleDragEnd,
      });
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
    const { onClick, onAnalytics, name, interactive, disabled } = this.props;

    if (disabled || !interactive) return;

    if (onClick) {
      onClick({} as any);
    }

    if (onAnalytics) {
      onAnalytics('container_press', {
        timestamp: new Date(),
        containerName: name,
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
   * Handle drag start
   */
  private handleDragStart = (event: any, gestureState: any): void => {
    const { onDragStart, onAnalytics, name } = this.props;

    this.setState({
      isDragging: true,
      dragOffset: { x: 0, y: 0 }
    });

    if (onDragStart) {
      onDragStart({} as any);
    }

    if (onAnalytics) {
      onAnalytics('container_drag_start', {
        timestamp: new Date(),
        containerName: name,
        action: 'drag_started',
      });
    }
  };

  /**
   * Handle drag move
   */
  private handleDragMove = (event: any, gestureState: any): void => {
    const { dx, dy } = gestureState;

    this.setState({
      dragOffset: { x: dx, y: dy }
    });
  };

  /**
   * Handle drag end
   */
  private handleDragEnd = (event: any, gestureState: any): void => {
    const { onDragEnd, onAnalytics, name } = this.props;

    this.setState({
      isDragging: false,
      dragOffset: { x: 0, y: 0 }
    });

    if (onDragEnd) {
      onDragEnd({} as any);
    }

    if (onAnalytics) {
      onAnalytics('container_drag_end', {
        timestamp: new Date(),
        containerName: name,
        action: 'drag_ended',
      });
    }
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IContainerNativeState> {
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
    const {
      variant = 'default',
      size,
      padding,
      margin,
      maxWidth,
      minWidth,
      fullHeight,
      verticalAlign,
      horizontalAlign,
      overflow,
      backgroundColor,
      borderRadius,
      boxShadow,
      interactive,
      draggable,
      style
    } = this.props;

    const { isHovered, isFocused, hasError, screenWidth, isDragging } = this.state;

    const variantStyles = getContainerVariantStyles(variant);
    const sizeStyles = getContainerSizeStyles(size);
    const paddingStyles = getContainerPaddingStyles(padding);
    const marginStyles = getContainerMarginStyles(margin);
    const alignmentStyles = getContainerAlignmentStyles(verticalAlign, horizontalAlign);
    const overflowStyles = getContainerOverflowStyles(overflow);
    const dimensionStyles = getContainerDimensionStyles(maxWidth, minWidth, fullHeight);
    const stateStyles = getContainerStateStyles(isHovered, isFocused, this.props.disabled, this.props.loading, hasError);
    const backgroundStyles = getContainerBackgroundStyles(backgroundColor);
    const borderStyles = getContainerBorderStyles(borderRadius);
    const shadowStyles = getContainerShadowStyles(boxShadow);
    const interactiveStyles = getContainerInteractiveStyles(interactive, draggable);
    const responsiveStyles = getResponsiveContainerStyles(screenWidth);

    return {
      ...containerNativeStyles.containerBase,
      ...variantStyles,
      ...sizeStyles,
      ...paddingStyles,
      ...marginStyles,
      ...alignmentStyles,
      ...overflowStyles,
      ...dimensionStyles,
      ...stateStyles,
      ...backgroundStyles,
      ...borderStyles,
      ...shadowStyles,
      ...interactiveStyles,
      ...responsiveStyles,
      ...(isDragging && containerNativeStyles.containerDragging),
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    return (
      <View
        style={[
          containerNativeStyles.containerError,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Container Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8 }}>
          Something went wrong
        </Text>
        <Text style={{ fontSize: 14, color: '#666' }}>
          Container encountered an error. Please check the console for details.
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      as = 'View',
      interactive,
      draggable,
      disabled,
      testId,
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onClick,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      onDragStart,
      onDragEnd,
      // Style props are handled separately
      variant,
      size,
      padding,
      margin,
      maxWidth,
      minWidth,
      fullHeight,
      verticalAlign,
      horizontalAlign,
      overflow,
      backgroundColor,
      borderRadius,
      boxShadow,
      style,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

    // Error boundary fallback
    if (this.state.hasError) {
      return this.renderErrorFallback();
    }

    // If interactive, wrap in TouchableOpacity
    if (interactive && onClick) {
      return (
        <TouchableOpacity
          onPress={this.handlePress}
          onPressIn={this.handlePressIn}
          onPressOut={this.handlePressOut}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          disabled={disabled}
          accessible={true}
          accessibilityLabel={accessibilityLabel || 'Container'}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole || 'button'}
          accessibilityState={{
            disabled: disabled,
          }}
          testID={testId}
          style={containerStyles}
          {...restProps}
        >
          {children}
        </TouchableOpacity>
      );
    }

    // If draggable, use PanResponder
    if (draggable && this.panResponder) {
      return (
        <Animated.View
          {...this.panResponder.panHandlers}
          style={[
            containerStyles,
            {
              opacity: this.state.animatedValue,
              transform: [
                {
                  translateX: this.state.dragOffset.x,
                },
                {
                  translateY: this.state.dragOffset.y,
                },
              ],
            },
          ]}
          accessible={true}
          accessibilityLabel={accessibilityLabel || 'Container'}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole || 'view'}
          accessibilityState={{
            disabled: disabled,
          }}
          testID={testId}
          {...restProps}
        >
          {children}
        </Animated.View>
      );
    }

    // Default container
    return (
      <Animated.View
        style={[
          containerStyles,
          {
            opacity: this.state.animatedValue,
          },
        ]}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Container'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'view'}
        accessibilityState={{
          disabled: disabled,
        }}
        testID={testId}
        {...restProps}
      >
        {children}
      </Animated.View>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Container;
