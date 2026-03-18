/**
 * Avatar Native Component
 *
 * React Native + Unistyles implementation of Avatar component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseAvatarProps } from './interfaces/IAvatar.base';
import type { IInteractiveAvatarProps } from './interfaces/IAvatar.interactive';
import { 
  avatarNativeStyles, 
  getAvatarSizeStyles, 
  getAvatarVariantStyles, 
  getAvatarStateStyles,
  getStatusIndicatorStyles,
  getBadgeStyles,
  getFallbackTextStyles,
  getBorderStyles,
  getShadowStyles,
  getCustomColorStyles
} from './Avatar.native.styles';

/**
 * Native Avatar Component Props
 * Combines Base + Interactive features for React Native platform
 */
export interface IAvatarNativeProps extends
    IBaseAvatarProps,
    IInteractiveAvatarProps {
  // Inherits ALL functionality from base interfaces
  // Additional native-specific props
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'circle' | 'square' | 'rounded' | 'hexagon';
  fallback?: React.ReactNode;
  status?: 'online' | 'offline' | 'away' | 'busy';
  badge?: React.ReactNode;
  badgeCount?: number;
  loading?: boolean;
  disabled?: boolean;
  clickable?: boolean;
  bordered?: boolean;
  shadowed?: boolean;
  gradient?: boolean;
  placeholder?: boolean;
  borderWidth?: 'thin' | 'medium' | 'thick';
  responsive?: boolean;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  statusPosition?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Avatar Component State
 */
interface IAvatarNativeState extends IBaseComponentState {
  isHovered: boolean;
  isPressed: boolean;
  isFocused: boolean;
  imageLoaded: boolean;
  imageError: boolean;
  screenWidth: number;
  screenHeight: number;
}

/**
 * Avatar Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Avatar extends BaseClassComponent<IAvatarNativeProps, IAvatarNativeState> {
  static displayName = 'Avatar';

  private animatedValue = useRef(new Animated.Value(1)).current;
  private scaleAnimation = useRef(new Animated.Value(1)).current;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IAvatarNativeState> {
    return {
      isHovered: false,
      isPressed: false,
      isFocused: false,
      imageLoaded: false,
      imageError: false,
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
      onAnalytics('avatar_mount', {
        timestamp: new Date(),
        avatarName: name,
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
      onAnalytics('avatar_press', {
        timestamp: new Date(),
        avatarName: name,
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
   * Handle image load
   */
  private handleImageLoad = (): void => {
    this.setState({
      imageLoaded: true,
      imageError: false,
    });
  };

  /**
   * Handle image error
   */
  private handleImageError = (): void => {
    this.setState({
      imageLoaded: false,
      imageError: true,
    });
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
      size = 'md', 
      variant = 'circle', 
      loading,
      disabled,
      clickable,
      bordered,
      shadowed,
      gradient,
      placeholder,
      borderWidth = 'medium',
      responsive,
      backgroundColor,
      textColor,
      borderColor,
      selected
    } = this.props;

    const { isHovered, isPressed, isFocused } = this.state;

    const sizeStyles = getAvatarSizeStyles(size);
    const variantStyles = getAvatarVariantStyles(variant);
    const stateStyles = getAvatarStateStyles(
      loading ? 'loading' : 
      disabled ? 'disabled' : 
      isPressed ? 'pressed' : 
      isHovered ? 'hovered' : 
      isFocused ? 'focused' : 
      selected ? 'selected' : 'default'
    );
    const borderStyles = getBorderStyles(bordered, borderWidth);
    const shadowStyles = getShadowStyles(shadowed);
    const customColorStyles = getCustomColorStyles(backgroundColor, textColor, borderColor);

    return {
      ...avatarNativeStyles.avatarContainer,
      ...sizeStyles,
      ...variantStyles,
      ...stateStyles,
      ...borderStyles,
      ...shadowStyles,
      ...customColorStyles,
      ...(gradient && avatarNativeStyles.avatarGradient),
      ...(placeholder && avatarNativeStyles.avatarPlaceholder),
      ...(clickable && avatarNativeStyles.avatarClickable),
      ...(responsive && avatarNativeStyles.avatarResponsive),
    };
  };

  /**
   * Get fallback text styles
   */
  private getFallbackTextStyles = () => {
    const { size = 'md', textColor } = this.props;

    const sizeStyles = getFallbackTextStyles(size);
    const customColorStyles = textColor ? { color: textColor } : {};

    return {
      ...avatarNativeStyles.avatarFallbackText,
      ...sizeStyles,
      ...customColorStyles,
    };
  };

  /**
   * Get fallback content
   */
  private getFallbackContent = (): React.ReactNode => {
    const { fallback, children, alt, fallbackText } = this.props;
    const { imageError } = this.state;

    if (!imageError && this.props.src) return null;

    // Use custom fallback if provided
    if (fallback) return fallback;

    // Use children if provided
    if (children) return children;

    // Generate initials from alt text or fallback text
    const textSource = alt || fallbackText || '';
    if (textSource) {
      const initials = textSource
        .split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .slice(0, 2)
        .join('');
      return initials || '?';
    }

    return '?';
  };

  /**
   * Render status indicator
   */
  private renderStatus = (): React.ReactNode => {
    const { status, statusPosition = 'top-right' } = this.props;

    if (!status) return null;

    const statusStyles = getStatusIndicatorStyles(status, statusPosition);

    return <View style={statusStyles} />;
  };

  /**
   * Render badge
   */
  private renderBadge = (): React.ReactNode => {
    const { badge, badgeCount } = this.props;

    if (!badge && !badgeCount) return null;

    const badgeStyles = getBadgeStyles(badgeCount);

    return (
      <View style={badgeStyles}>
        {badge || (
          badgeCount && (
            <Text style={avatarNativeStyles.badgeText}>
              {badgeCount > 9 ? '9+' : badgeCount}
            </Text>
          )
        )}
      </View>
    );
  };

  /**
   * Render loading overlay
   */
  private renderLoadingOverlay = (): React.ReactNode => {
    const { loading } = this.props;

    if (!loading) return null;

    return (
      <View style={avatarNativeStyles.loadingOverlay}>
        <ActivityIndicator
          style={avatarNativeStyles.loadingIndicator}
          size="small"
          color="#007bff"
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel="Loading"
        />
        <Text style={avatarNativeStyles.loadingText}>
          Loading...
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      src,
      alt,
      children,
      fallback,
      badge,
      badgeCount,
      status,
      statusPosition,
      loading,
      disabled,
      clickable,
      bordered,
      shadowed,
      gradient,
      placeholder,
      borderWidth,
      responsive,
      backgroundColor,
      textColor,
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
      ...restProps
    } = this.props;

    const { imageError } = this.state;

    const containerStyles = this.getContainerStyles();
    const fallbackTextStyles = this.getFallbackTextStyles();

    const AvatarContainer = clickable ? TouchableOpacity : View;

    return (
      <AvatarContainer
        style={containerStyles}
        onPress={clickable ? this.handlePress : undefined}
        onPressIn={clickable ? this.handlePressIn : undefined}
        onPressOut={clickable ? this.handlePressOut : undefined}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={disabled}
        accessible={true}
        accessibilityLabel={accessibilityLabel || alt || 'Avatar'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'image'}
        accessibilityState={{
          disabled: disabled,
          busy: loading,
          selected: selected,
        }}
        testID={testId}
      >
        {/* Image */}
        {src && !imageError && (
          <Image
            source={{ uri: src }}
            style={avatarNativeStyles.avatarImage}
            onLoad={this.handleImageLoad}
            onError={this.handleImageError}
            accessible={true}
            accessibilityRole="image"
            accessibilityLabel={alt || 'Avatar image'}
          />
        )}

        {/* Fallback content */}
        {(!src || imageError) && (
          <View style={avatarNativeStyles.avatarFallback}>
            <Text style={fallbackTextStyles}>
              {this.getFallbackContent()}
            </Text>
          </View>
        )}

        {/* Status indicator */}
        {this.renderStatus()}

        {/* Badge */}
        {this.renderBadge()}

        {/* Loading overlay */}
        {this.renderLoadingOverlay()}
      </AvatarContainer>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Avatar;
