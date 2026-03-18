/**
 * Space Native Component
 *
 * React Native + Unistyles implementation of Space component with comprehensive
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
import type { ISpaceProps } from './interfaces/ISpace';
import { 
  spaceNativeStyles, 
  getSpaceContainerStyles, 
  getSpaceItemStyles, 
  getSpaceSplitItemStyles,
  getSpaceStateStyles,
  getResponsiveSpaceStyles,
  getSpaceSplitTextStyles,
  getSpaceWrapStyles,
  getSpaceBothDirectionStyles,
  getSpaceSpacingValue
} from './Space.native.styles';

/**
 * Native Space Component Props
 * Extends ISpaceProps for React Native platform
 */
export interface ISpaceNativeProps extends ISpaceProps {
  // Inherits ALL functionality from ISpaceProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Space Component State
 */
interface ISpaceNativeState extends IBaseComponentState {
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
 * Space Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Space extends BaseClassComponent<ISpaceNativeProps, ISpaceNativeState> {
  static displayName = 'Space';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ISpaceNativeState> {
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
      onAnalytics('space_mount', {
        timestamp: new Date(),
        spaceName: name,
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
      onAnalytics('space_press', {
        timestamp: new Date(),
        spaceName: name,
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
  static getDerivedStateFromError(error: Error): Partial<ISpaceNativeState> {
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
      direction = 'horizontal',
      wrap = false,
      align = 'center',
      justify = 'start',
      style
    } = this.props;

    const { isHovered, isFocused, hasError, screenWidth } = this.state;

    const containerStyles = getSpaceContainerStyles(direction, wrap, align, justify);
    const stateStyles = getSpaceStateStyles(isHovered, isFocused, this.props.disabled, hasError);
    const responsiveStyles = getResponsiveSpaceStyles(screenWidth);

    return {
      ...spaceNativeStyles.spaceContainer,
      ...containerStyles,
      ...stateStyles,
      ...responsiveStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get item styles
   */
  private getItemStyles = (index: number, totalItems: number) => {
    const { 
      direction = 'horizontal',
      spaceSize,
      style
    } = this.props;

    const itemStyles = getSpaceItemStyles(index, totalItems, direction, spaceSize);

    return {
      ...spaceNativeStyles.spaceItem,
      ...itemStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get split item styles
   */
  private getSplitItemStyles = () => {
    const { 
      direction = 'horizontal',
      spaceSize,
      style
    } = this.props;

    const splitItemStyles = getSpaceSplitItemStyles(direction, spaceSize);

    return {
      ...spaceNativeStyles.spaceSplitItem,
      ...splitItemStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get split text styles
   */
  private getSplitTextStyles = () => {
    const { 
      style
    } = this.props;

    const splitTextStyles = getSpaceSplitTextStyles();

    return {
      ...spaceNativeStyles.spaceSplitText,
      ...splitTextStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Render children with spacing
   */
  private renderChildrenWithSpacing = (): React.ReactNode => {
    const { children, split } = this.props;

    if (!children) {
      return null;
    }

    const childrenArray = React.Children.toArray(children);
    const totalItems = childrenArray.length;

    return childrenArray.map((child, index) => {
      if (!React.isValidElement(child)) {
        return child;
      }

      const itemStyles = this.getItemStyles(index, totalItems);

      return (
        <React.Fragment key={index}>
          <View style={itemStyles}>
            {child}
          </View>

          {/* Render split between items */}
          {split && index < totalItems - 1 && (
            <View style={this.getSplitItemStyles()}>
              <Text style={this.getSplitTextStyles()}>
                {split}
              </Text>
            </View>
          )}
        </React.Fragment>
      );
    });
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    return (
      <View
        style={[
          spaceNativeStyles.spaceError,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Space Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8 }}>
          Something went wrong
        </Text>
        <Text style={{ fontSize: 14, color: '#666' }}>
          Space encountered an error. Please check console for details.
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
      testId = 'space',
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
      wrap,
      align,
      justify,
      spaceSize,
      split,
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
          accessibilityLabel={accessibilityLabel || 'Space'}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole || 'button'}
          accessibilityState={{
            disabled: disabled,
          }}
          testID={testId}
          style={containerStyles}
          {...restProps}
        >
          {this.renderChildrenWithSpacing()}
        </TouchableOpacity>
      );
    }

    // Default space
    return (
      <Animated.View
        style={[
          containerStyles,
          {
            opacity: this.state.animatedValue,
          },
        ]}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Space'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'presentation'}
        accessibilityState={{
          disabled: disabled,
        }}
        testID={testId}
        {...restProps}
      >
        {this.renderChildrenWithSpacing()}
      </Animated.View>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Space;
