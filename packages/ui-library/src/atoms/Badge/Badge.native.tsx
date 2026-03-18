/**
 * Badge Native Component
 *
 * React Native + Unistyles implementation of Badge component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseBadgeProps } from './interfaces/IBadge.base';
import type { IInteractiveBadgeProps } from './interfaces/IBadge.interactive';
import { 
  badgeNativeStyles, 
  getBadgeSizeStyles, 
  getBadgeVariantStyles, 
  getBadgeShapeStyles,
  getBadgeStateStyles,
  getBadgeTextStyles,
  getBadgeDotStyles,
  getBadgePositionedStyles,
  getBadgeOutlineStyles,
  getBadgeGhostStyles,
  getCustomColorStyles
} from './Badge.native.styles';

/**
 * Native Badge Component Props
 * Combines Base + Interactive features for React Native platform
 */
export interface IBadgeNativeProps extends
    IBaseBadgeProps,
    IInteractiveBadgeProps {
  // Inherits ALL functionality from base interfaces
  // Additional native-specific props
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  shape?: 'pill' | 'square' | 'rounded';
  dot?: boolean;
  count?: number;
  positioned?: boolean;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  clickable?: boolean;
  outline?: boolean;
  ghost?: boolean;
  loading?: boolean;
  disabled?: boolean;
  bordered?: boolean;
  responsive?: boolean;
  maxCount?: number;
  showZero?: boolean;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Badge Component State
 */
interface IBadgeNativeState extends IBaseComponentState {
  isHovered: boolean;
  isPressed: boolean;
  isFocused: boolean;
  screenWidth: number;
  screenHeight: number;
}

/**
 * Badge Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Badge extends BaseClassComponent<IBadgeNativeProps, IBadgeNativeState> {
  static displayName = 'Badge';

  private animatedValue = useRef(new Animated.Value(1)).current;
  private scaleAnimation = useRef(new Animated.Value(1)).current;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IBadgeNativeState> {
    return {
      isHovered: false,
      isPressed: false,
      isFocused: false,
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
      onAnalytics('badge_mount', {
        timestamp: new Date(),
        badgeName: name,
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
    const { onClick, onAnalytics, name, clickable, disabled } = this.props;

    if (disabled || !clickable) return;

    this.setState({ isPressed: true });
    this.animatePress();

    if (onClick) {
      onClick({} as any);
    }

    if (onAnalytics) {
      onAnalytics('badge_press', {
        timestamp: new Date(),
        badgeName: name,
        action: 'pressed',
      });
    }

    // Reset pressed state after animation
    setTimeout(() => {
      this.setState({ isPressed: false });
    }, 150);
  };

  /**
   * Handle press in
   */
  private handlePressIn = (): void => {
    const { hoverable, disabled } = this.props;

    if (disabled || !hoverable) return;

    this.setState({ isHovered: true });
    this.animateHover(true);
  };

  /**
   * Handle press out
   */
  private handlePressOut = (): void => {
    const { hoverable, disabled } = this.props;

    if (disabled || !hoverable) return;

    this.setState({ isHovered: false });
    this.animateHover(false);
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
   * Animate hover
   */
  private animateHover = (hovered: boolean): void => {
    Animated.timing(this.animatedValue, {
      toValue: hovered ? 0.8 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  /**
   * Animate press
   */
  private animatePress = (): void => {
    Animated.sequence([
      Animated.timing(this.scaleAnimation, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(this.scaleAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { 
      variant = 'default', 
      size = 'md', 
      shape = 'pill',
      dot,
      positioned,
      clickable,
      outline,
      ghost,
      loading,
      disabled,
      bordered,
      responsive,
      color,
      backgroundColor,
      borderColor,
      selected
    } = this.props;

    const { isHovered, isPressed, isFocused } = this.state;

    const sizeStyles = getBadgeSizeStyles(size);
    const variantStyles = getBadgeVariantStyles(variant);
    const shapeStyles = getBadgeShapeStyles(shape);
    const stateStyles = getBadgeStateStyles(
      loading ? 'loading' : 
      disabled ? 'disabled' : 
      isPressed ? 'pressed' : 
      isHovered ? 'hovered' : 
      isFocused ? 'focused' : 
      selected ? 'selected' : 'default'
    );
    const dotStyles = getBadgeDotStyles(dot);
    const positionedStyles = getBadgePositionedStyles(positioned);
    const outlineStyles = getBadgeOutlineStyles(outline, variant);
    const ghostStyles = getBadgeGhostStyles(ghost, variant);
    const customColorStyles = getCustomColorStyles(color, backgroundColor, borderColor);

    return {
      ...badgeNativeStyles.badgeContainer,
      ...sizeStyles,
      ...variantStyles,
      ...shapeStyles,
      ...stateStyles,
      ...dotStyles,
      ...positionedStyles,
      ...outlineStyles,
      ...ghostStyles,
      ...customColorStyles,
      ...(bordered && badgeNativeStyles.badgeBordered),
      ...(clickable && badgeNativeStyles.badgeClickable),
      ...(responsive && badgeNativeStyles.badgeResponsive),
    };
  };

  /**
   * Get text styles
   */
  private getTextStyles = () => {
    const { 
      size = 'md', 
      variant = 'default', 
      color,
      backgroundColor,
      borderColor 
    } = this.props;

    const textStyles = getBadgeTextStyles(size, variant);
    const customColorStyles = getCustomColorStyles(color, backgroundColor, borderColor);

    return {
      ...badgeNativeStyles.badgeText,
      ...textStyles,
      ...customColorStyles,
    };
  };

  /**
   * Get badge content
   */
  private getBadgeContent = (): React.ReactNode => {
    const { children, count, dot, maxCount = 99, showZero } = this.props;

    if (dot) {
      return null; // Dot badge doesn't show content
    }

    if (count !== undefined) {
      // Don't show zero if showZero is false
      if (count === 0 && !showZero) {
        return null;
      }

      // Show maxCount+ if count exceeds maxCount
      return count > maxCount ? `${maxCount}+` : count.toString();
    }

    if (children) {
      return children;
    }

    return null;
  };

  /**
   * Render loading overlay
   */
  private renderLoadingOverlay = (): React.ReactNode => {
    const { loading } = this.props;

    if (!loading) return null;

    return (
      <View style={badgeNativeStyles.badgeLoading}>
        <ActivityIndicator
          size="small"
          color="#007bff"
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel="Loading"
        />
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      count,
      dot,
      positioned,
      clickable,
      outline,
      ghost,
      loading,
      disabled,
      bordered,
      responsive,
      maxCount,
      showZero,
      color,
      backgroundColor,
      borderColor,
      selected,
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
      // Style props are handled separately
      variant,
      size,
      shape,
      ...restProps
    } = this.props;

    const content = this.getBadgeContent();

    // Don't render if no content and not a dot badge
    if (!content && !dot) return null;

    const containerStyles = this.getContainerStyles();
    const textStyles = this.getTextStyles();

    const BadgeContainer = clickable ? TouchableOpacity : View;

    return (
      <BadgeContainer
        style={containerStyles}
        onPress={clickable ? this.handlePress : undefined}
        onPressIn={clickable ? this.handlePressIn : undefined}
        onPressOut={clickable ? this.handlePressOut : undefined}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={disabled}
        accessible={true}
        accessibilityLabel={accessibilityLabel || (typeof content === 'string' ? content : 'Badge')}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'text'}
        accessibilityState={{
          disabled: disabled,
          busy: loading,
          selected: selected,
        }}
        testID={testId}
      >
        {/* Badge content */}
        {!dot && content && (
          <Text style={textStyles}>
            {content}
          </Text>
        )}

        {/* Loading overlay */}
        {this.renderLoadingOverlay()}
      </BadgeContainer>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Badge;
