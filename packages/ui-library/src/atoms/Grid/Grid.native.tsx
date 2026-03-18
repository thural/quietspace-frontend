/**
 * Grid Native Component
 *
 * React Native + Unistyles implementation of Grid component with comprehensive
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
import type { IGridProps, GridBreakpoint } from './interfaces/IGrid';
import { 
  gridNativeStyles, 
  getGridContainerStyles, 
  getGridItemStyles,
  getGridStateStyles,
  getResponsiveGridStyles,
  getGridBreakpoint,
  getGridItemWidth
} from './Grid.native.styles';

/**
 * Native Grid Component Props
 * Extends IGridProps for React Native platform
 */
export interface IGridNativeProps extends IGridProps {
  // Inherits ALL functionality from IGridProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Grid Component State
 */
interface IGridNativeState extends IBaseComponentState {
  currentBreakpoint: GridBreakpoint;
  isResponsive: boolean;
  gridWidth: number;
  screenWidth: number;
  screenHeight: number;
  animatedValue: Animated.Value;
  isHovered: boolean;
  isFocused: boolean;
}

/**
 * Grid Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Grid extends BaseClassComponent<IGridNativeProps, IGridNativeState> {
  static displayName = 'Grid';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IGridNativeState> {
    return {
      currentBreakpoint: 'md',
      isResponsive: false,
      gridWidth: 0,
      screenWidth: Dimensions.get('window').width,
      screenHeight: Dimensions.get('window').height,
      animatedValue: new Animated.Value(1),
      isHovered: false,
      isFocused: false,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    this.updateGridWidth();
    
    const { onAnalytics, name } = this.props;
    
    if (onAnalytics) {
      onAnalytics('grid_mount', {
        timestamp: new Date(),
        gridName: name,
        action: 'mounted',
      });
    }
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: IGridNativeProps): void {
    if (prevProps.responsive !== this.props.responsive) {
      this.setState({ isResponsive: !!this.props.responsive });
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
    this.updateBreakpoint(window.width);
  };

  /**
   * Update grid width manually
   */
  private updateGridWidth = (): void => {
    // In React Native, we'll use the screen width as grid width
    const width = this.state.screenWidth;
    this.setState({ gridWidth: width });
    this.updateBreakpoint(width);
  };

  /**
   * Determine current breakpoint based on width
   */
  private updateBreakpoint = (width: number): void => {
    const breakpoint = getGridBreakpoint(width);
    
    if (breakpoint !== this.state.currentBreakpoint) {
      this.setState({ currentBreakpoint: breakpoint });
    }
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
      onAnalytics('grid_press', {
        timestamp: new Date(),
        gridName: name,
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
  static getDerivedStateFromError(error: Error): Partial<IGridNativeState> {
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
      columns = 12,
      gap = 'md',
      align = 'stretch',
      justify = 'start',
      direction = 'row',
      wrap = 'wrap',
      minItemHeight,
      maxWidth,
      fullWidth = false,
      style
    } = this.props;

    const { isHovered, isFocused, screenWidth, isResponsive } = this.state;

    const containerStyles = getGridContainerStyles(
      columns,
      gap,
      align,
      justify,
      direction,
      wrap,
      minItemHeight,
      maxWidth,
      fullWidth
    );

    const stateStyles = getGridStateStyles(isHovered, isFocused, this.props.disabled, this.state.hasError);
    const responsiveStyles = isResponsive ? getResponsiveGridStyles(screenWidth, this.props.responsive) : {};

    return {
      ...gridNativeStyles.gridContainer,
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
      columns = 12,
      gap = 'md',
      style
    } = this.props;

    const itemStyles = getGridItemStyles(columns, index, gap);

    return {
      ...gridNativeStyles.gridItem,
      ...itemStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Render grid items with proper spacing
   */
  private renderGridItems = (): React.ReactNode => {
    const { children } = this.props;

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
        <View key={index} style={itemStyles}>
          {child}
        </View>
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
          gridNativeStyles.gridError,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Grid Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8 }}>
          Something went wrong
        </Text>
        <Text style={{ fontSize: 14, color: '#666' }}>
          Grid encountered an error. Please check console for details.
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
      testId = 'grid',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      // Style props are handled separately
      columns,
      gap,
      align,
      justify,
      direction,
      wrap,
      minItemHeight,
      maxWidth,
      fullWidth,
      responsive,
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
          accessibilityLabel={accessibilityLabel || 'Grid'}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole || 'grid'}
          accessibilityState={{
            disabled: disabled,
          }}
          testID={testId}
          style={containerStyles}
          {...restProps}
        >
          {this.renderGridItems()}
        </TouchableOpacity>
      );
    }

    // Default grid
    return (
      <Animated.View
        style={[
          containerStyles,
          {
            opacity: this.state.animatedValue,
          },
        ]}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Grid'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'grid'}
        accessibilityState={{
          disabled: disabled,
        }}
        testID={testId}
        {...restProps}
      >
        {this.renderGridItems()}
      </Animated.View>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Grid;
