/**
 * Tooltip Native Component
 *
 * React Native + Unistyles implementation of Tooltip component with comprehensive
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
  TouchableWithoutFeedback,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseTooltipProps } from './interfaces/ITooltip.base';
import { 
  tooltipNativeStyles, 
  getTooltipPlacementStyles, 
  getTooltipVariantStyles,
  getTooltipSizeStyles,
  getTooltipArrowStyles,
  getTooltipStateStyles,
  getTooltipMobileStyles,
  getTooltipPopupStyles,
  getTooltipContainerStyles
} from './Tooltip.native.styles';

/**
 * Native Tooltip Component Props
 * Extends IBaseTooltipProps for React Native platform
 */
export interface ITooltipNativeProps extends IBaseTooltipProps {
  // Inherits ALL functionality from IBaseTooltipProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Tooltip Component State
 */
interface ITooltipNativeState extends IBaseComponentState {
  isVisible: boolean;
  isHovered: boolean;
  isFocused: boolean;
  position: { x: number; y: number };
  animatedValue: Animated.Value;
  screenWidth: number;
  screenHeight: number;
}

/**
 * Tooltip Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Tooltip extends BaseClassComponent<ITooltipNativeProps, ITooltipNativeState> {
  static displayName = 'Tooltip';

  private tooltipRef = React.createRef<View>();
  private triggerRef = React.createRef<TouchableOpacity>();
  private timeoutId: number | null = null;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ITooltipNativeState> {
    return {
      isVisible: false,
      isHovered: false,
      isFocused: false,
      position: { x: 0, y: 0 },
      animatedValue: new Animated.Value(0),
      screenWidth: Dimensions.get('window').width,
      screenHeight: Dimensions.get('window').height,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    
    const { onAnalytics, name } = this.props;
    
    if (onAnalytics) {
      onAnalytics('tooltip_mount', {
        timestamp: new Date(),
        tooltipName: name,
        action: 'mounted',
      });
    }
  }

  /**
   * Component will unmount
   */
  componentWillUnmount(): void {
    this.cleanupEventListeners();
    this.clearTimeout();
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
   * Clear timeout
   */
  private clearTimeout = (): void => {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  };

  /**
   * Handle press in (for click trigger)
   */
  private handlePressIn = (): void => {
    const { disabled, trigger = 'hover', mouseEnterDelay = 0 } = this.props;

    if (disabled || trigger !== 'hover') return;

    this.clearTimeout();
    this.timeoutId = window.setTimeout(() => {
      this.setState({ isVisible: true, isHovered: true });
    }, mouseEnterDelay);
  };

  /**
   * Handle press out (for hover trigger)
   */
  private handlePressOut = (): void => {
    const { disabled, trigger = 'hover', mouseLeaveDelay = 0 } = this.props;

    if (disabled || trigger !== 'hover') return;

    this.clearTimeout();
    this.timeoutId = window.setTimeout(() => {
      this.setState({ isVisible: false, isHovered: false });
    }, mouseLeaveDelay);
  };

  /**
   * Handle press (for click trigger)
   */
  private handlePress = (event: any): void => {
    const { disabled, trigger = 'click', onAnalytics, name } = this.props;

    if (disabled || trigger !== 'click') return;

    if (onAnalytics) {
      onAnalytics('tooltip_press', {
        timestamp: new Date(),
        tooltipName: name,
        action: 'pressed',
      });
    }

    // Get position from event
    const position = { x: event.nativeEvent?.pageX || 0, y: event.nativeEvent?.pageY || 0 };

    this.setState(prevState => ({
      isVisible: !prevState.isVisible,
      position,
    }));

    // Animate the tooltip
    Animated.sequence([
      Animated.timing(this.state.animatedValue, {
        toValue: prevState.isVisible ? 0 : 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  /**
   * Handle focus (for focus trigger)
   */
  private handleFocus = (event: any): void => {
    const { disabled, trigger = 'focus' } = this.props;

    if (disabled || trigger !== 'focus') return;

    this.setState({ isVisible: true, isFocused: true });
    
    // Get position from event
    const position = { x: event.nativeEvent?.pageX || 0, y: event.nativeEvent?.pageY || 0 };
    this.setState({ position });
  };

  /**
   * Handle blur (for focus trigger)
   */
  private handleBlur = (): void => {
    const { trigger = 'focus' } = this.props;

    if (trigger !== 'focus') return;

    this.setState({ isVisible: false, isFocused: false });
  };

  /**
   * Handle long press (for context menu trigger)
   */
  private handleLongPress = (event: any): void => {
    const { disabled, trigger = 'context-menu', onAnalytics, name } = this.props;

    if (disabled || trigger !== 'context-menu') return;

    if (onAnalytics) {
      onAnalytics('tooltip_context_menu', {
        timestamp: new Date(),
        tooltipName: name,
        action: 'context_menu_triggered',
      });
    }

    // Get position from event
    const position = { x: event.nativeEvent?.pageX || 0, y: event.nativeEvent?.pageY || 0 };

    this.setState({
      isVisible: true,
      position,
    });
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ITooltipNativeState> {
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
   * Get placement styles
   */
  private getPlacementStyles = () => {
    const { placement = 'top', offset = [0, 0] } = this.props;
    const { position } = this.state;

    return getTooltipPlacementStyles(placement, offset);
  };

  /**
   * Get variant styles
   */
  private getVariantStyles = () => {
    const { variant = 'default' } = this.props;
    return getTooltipVariantStyles(variant);
  };

  /**
   * Get size styles
   */
  private getSizeStyles = () => {
    const { size = 'md' } = this.props;
    return getTooltipSizeStyles(size);
  };

  /**
   * Get arrow styles
   */
  private getArrowStyles = () => {
    const { placement = 'top', variant = 'default', arrow = true } = this.props;
    
    if (!arrow) return {};
    
    return getTooltipArrowStyles(placement, variant);
  };

  /**
   * Get state styles
   */
  private getStateStyles = () => {
    const { disabled } = this.props;
    const { isHovered, isFocused, hasError } = this.state;

    return getTooltipStateStyles(isHovered, isFocused, disabled, hasError);
  };

  /**
   * Get mobile styles
   */
  private getMobileStyles = () => {
    const { mobile = false } = this.props;
    return getTooltipMobileStyles(mobile);
  };

  /**
   * Get popup styles
   */
  private getPopupStyles = () => {
    const { visible = false } = this.props;
    const { isVisible } = this.state;

    const shouldShow = visible !== undefined ? visible : isVisible;
    return getTooltipPopupStyles(shouldShow);
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { disabled } = this.props;
    return getTooltipContainerStyles(disabled);
  };

  /**
   * Render tooltip content
   */
  private renderTooltipContent = (): React.ReactNode => {
    const { title } = this.props;

    if (!title) return null;

    const contentStyles = {
      ...this.getVariantStyles(),
      ...this.getSizeStyles(),
    };

    return (
      <View style={contentStyles}>
        <Text style={{ textAlign: 'center' as any }}>
          {title}
        </Text>
      </View>
    );
  };

  /**
   * Render tooltip arrow
   */
  private renderArrow = (): React.ReactNode => {
    const { arrow = true } = this.props;

    if (!arrow) return null;

    const arrowStyles = this.getArrowStyles();

    return (
      <View style={arrowStyles} />
    );
  };

  /**
   * Render tooltip popup
   */
  private renderPopup = (): React.ReactNode => {
    const { destroyTooltipOnHide = false } = this.props;
    const { isVisible } = this.state;

    if (!isVisible && destroyTooltipOnHide) return null;

    const popupStyles = {
      ...this.getPopupStyles(),
      ...this.getPlacementStyles(),
      ...this.getStateStyles(),
      ...this.getMobileStyles(),
    };

    return (
      <Animated.View
        style={[
          popupStyles,
          {
            opacity: this.state.animatedValue,
          },
        ]}
      >
        {this.renderArrow()}
        {this.renderTooltipContent()}
      </Animated.View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    return (
      <View
        style={[
          tooltipNativeStyles.tooltipErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Tooltip Error"
        accessibilityLiveRegion="polite"
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          Something went wrong
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          Tooltip encountered an error. Please check console for details.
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
      title,
      placement = 'top',
      variant = 'default',
      size = 'md',
      visible = false,
      disabled = false,
      trigger = 'hover',
      arrow = true,
      mouseEnterDelay = 0,
      mouseLeaveDelay = 0,
      showDelay = 0,
      hideDelay = 0,
      mobile = false,
      destroyTooltipOnHide = false,
      alignCenter = false,
      offset = [0, 0],
      zIndex = 1000,
      containerSize,
      testId = 'tooltip',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onPress,
      onFocus,
      onBlur,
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

    // Determine trigger type and appropriate handlers
    const triggerHandlers = {
      ...(trigger === 'hover' && {
        onPressIn: this.handlePressIn,
        onPressOut: this.handlePressOut,
      }),
      ...(trigger === 'click' && {
        onPress: this.handlePress,
      }),
      ...(trigger === 'focus' && {
        onFocus: this.handleFocus,
        onBlur: this.handleBlur,
      }),
      ...(trigger === 'context-menu' && {
        onLongPress: this.handleLongPress,
      }),
    };

    return (
      <View
        ref={this.tooltipRef}
        style={containerStyles}
        accessible={true}
        accessibilityLabel={accessibilityLabel || 'Tooltip'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'group'}
        accessibilityState={{
          disabled: disabled,
        }}
        testID={testId}
        {...restProps}
      >
        <TouchableOpacity
          ref={this.triggerRef}
          {...triggerHandlers}
          disabled={disabled}
          style={{ flex: 1 }}
        >
          {children}
        </TouchableOpacity>
        {this.renderPopup()}
      </View>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Tooltip;
