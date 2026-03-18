/**
 * FlexContainer Native Component
 *
 * React Native + Unistyles implementation of FlexContainer component with comprehensive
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
import type { IFlexContainerProps } from './interfaces/IFlexContainer';
import {
  flexContainerNativeStyles,
  getFlexDirectionStyles,
  getFlexWrapStyles,
  getFlexJustifyStyles,
  getFlexAlignStyles,
  getFlexDisplayStyles,
  getFlexPropertiesStyles,
  getFlexAlignSelfStyles,
  getFlexOrderStyles,
  getFlexGapStyles,
  getFlexPaddingStyles,
  getFlexMarginStyles,
  getFlexHeightStyles,
  getFlexStateStyles,
  getResponsiveFlexContainerStyles
} from './FlexContainer.native.styles';

/**
 * Native FlexContainer Component Props
 * Extends IFlexContainerProps for React Native platform
 */
export interface IFlexContainerNativeProps extends IFlexContainerProps {
  // Inherits ALL functionality from IFlexContainerProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native FlexContainer Component State
 */
interface IFlexContainerNativeState extends IBaseComponentState {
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
 * FlexContainer Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class FlexContainer extends BaseClassComponent<IFlexContainerNativeProps, IFlexContainerNativeState> {
  static displayName = 'FlexContainer';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IFlexContainerNativeState> {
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
      onAnalytics('flexcontainer_mount', {
        timestamp: new Date(),
        flexContainerName: name,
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
      onAnalytics('flexcontainer_press', {
        timestamp: new Date(),
        flexContainerName: name,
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
  static getDerivedStateFromError(error: Error): Partial<IFlexContainerNativeState> {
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
   * Get flex container styles
   */
  private getFlexContainerStyles = () => {
    const {
      direction = 'row',
      flexWrap = 'nowrap',
      flexJustify = 'flex-start',
      flexAlign = 'stretch',
      inline = false,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf = 'auto',
      order,
      gap,
      padding,
      margin,
      minHeight,
      maxHeight,
      style
    } = this.props;

    const { isHovered, isFocused, hasError, screenWidth } = this.state;

    const directionStyles = getFlexDirectionStyles(direction);
    const wrapStyles = getFlexWrapStyles(flexWrap);
    const justifyStyles = getFlexJustifyStyles(flexJustify);
    const alignStyles = getFlexAlignStyles(flexAlign);
    const displayStyles = getFlexDisplayStyles(inline);
    const propertiesStyles = getFlexPropertiesStyles(flexGrow, flexShrink, flexBasis);
    const alignSelfStyles = getFlexAlignSelfStyles(alignSelf);
    const orderStyles = getFlexOrderStyles(order);
    const gapStyles = getFlexGapStyles(gap);
    const paddingStyles = getFlexPaddingStyles(padding);
    const marginStyles = getFlexMarginStyles(margin);
    const heightStyles = getFlexHeightStyles(minHeight, maxHeight);
    const stateStyles = getFlexStateStyles(isHovered, isFocused, this.props.disabled, hasError);
    const responsiveStyles = getResponsiveFlexContainerStyles(screenWidth);

    return {
      ...flexContainerNativeStyles.flexContainerBase,
      ...directionStyles,
      ...wrapStyles,
      ...justifyStyles,
      ...alignStyles,
      ...displayStyles,
      ...propertiesStyles,
      ...alignSelfStyles,
      ...orderStyles,
      ...gapStyles,
      ...paddingStyles,
      ...marginStyles,
      ...heightStyles,
      ...stateStyles,
      ...responsiveStyles,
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
          flexContainerNativeStyles.flexContainerError,
          this.getFlexContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="FlexContainer Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8 }}>
          Something went wrong
        </Text>
        <Text style={{ fontSize: 14, color: '#666' }}>
          FlexContainer encountered an error. Please check the console for details.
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
      onClick,
      disabled,
      testId = 'flex-container',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      // Style props are handled separately
      direction,
      flexWrap,
      flexJustify,
      flexAlign,
      inline,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order,
      gap,
      padding,
      margin,
      minHeight,
      maxHeight,
      style,
      ...restProps
    } = this.props;

    const flexContainerStyles = this.getFlexContainerStyles();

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
          accessibilityLabel={accessibilityLabel || 'FlexContainer'}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole || 'button'}
          accessibilityState={{
            disabled: disabled,
          }}
          testID={testId}
          style={flexContainerStyles}
          {...restProps}
        >
          {children}
        </TouchableOpacity>
      );
    }

    // Default flex container
    return (
      <Animated.View
        style={[
          flexContainerStyles,
          {
            opacity: this.state.animatedValue,
          },
        ]}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'FlexContainer'}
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

export default FlexContainer;
