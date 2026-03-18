/**
 * Card Native Component
 *
 * React Native + Unistyles implementation of Card component with comprehensive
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
  Image,
  ActivityIndicator,
  Animated,
  Platform,
  Dimensions,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseCardProps } from './interfaces/ICard.base';
import type { IInteractiveCardProps } from './interfaces/ICard.interactive';
import { cardNativeStyles, getCardSizeStyles, getCardVariantStyles, getCardStateStyles } from './Card.native.styles';

/**
 * Native Card Component Props
 * Combines Base + Interactive features for React Native platform
 */
export interface ICardNativeProps extends
    IBaseCardProps,
    IInteractiveCardProps {
  // Inherits ALL functionality from base interfaces
  // Additional native-specific props
  hoverable?: boolean;
  clickable?: boolean;
  selected?: boolean;
  disabled?: boolean;
  loading?: boolean;
  image?: string;
  imageAlt?: string;
  imagePosition?: 'top' | 'bottom' | 'left' | 'right' | 'background';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  shadow?: boolean;
  border?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  width?: string | number;
  height?: string | number;
  minHeight?: string | number;
  maxHeight?: string | number;
  tooltip?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
  autoFocus?: boolean;
  tabIndex?: number;
  role?: string;
}

/**
 * Native Card Component State
 */
interface ICardNativeState extends IBaseComponentState {
  isHovered: boolean;
  isPressed: boolean;
  isAnimating: boolean;
  imageLoaded: boolean;
  imageError: boolean;
  screenWidth: number;
  screenHeight: number;
}

/**
 * Card Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Card extends BaseClassComponent<ICardNativeProps, ICardNativeState> {
  static displayName = 'Card';

  private animatedValue = useRef(new Animated.Value(0)).current;
  private scaleAnimation = useRef(new Animated.Value(1)).current;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ICardNativeState> {
    return {
      isHovered: false,
      isPressed: false,
      isAnimating: false,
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
      onAnalytics('card_mount', {
        timestamp: new Date(),
        cardName: name,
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
      onAnalytics('card_press', {
        timestamp: new Date(),
        cardName: name,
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
      toValue: hovered ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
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
    const { size = 'md', variant = 'default', disabled, loading, clickable } = this.props;
    const { isHovered, isPressed, imageError } = this.state;

    const sizeStyles = getCardSizeStyles(size);
    const variantStyles = getCardVariantStyles(variant);
    const stateStyles = getCardStateStyles(
      loading ? 'loading' : 
      isPressed ? 'pressed' : 
      isHovered ? 'hovered' : 
      disabled ? 'disabled' : 'default'
    );

    return {
      ...cardNativeStyles.cardContainer,
      ...sizeStyles.container,
      ...variantStyles,
      ...stateStyles,
      ...(clickable && cardNativeStyles.fullWidth),
      ...(imageError && cardNativeStyles.cardDisabled),
    };
  };

  /**
   * Get image styles
   */
  private getImageStyles = () => {
    const { imagePosition } = this.props;

    switch (imagePosition) {
      case 'top':
        return cardNativeStyles.cardImageTop;
      case 'bottom':
        return cardNativeStyles.cardImageBottom;
      case 'left':
        return cardNativeStyles.cardImageLeft;
      case 'right':
        return cardNativeStyles.cardImageRight;
      case 'background':
        return cardNativeStyles.cardImageBackground;
      default:
        return {};
    }
  };

  /**
   * Render header
   */
  private renderHeader = (): React.ReactNode => {
    const { title, subtitle } = this.props;

    if (!title && !subtitle) return null;

    return (
      <View style={cardNativeStyles.cardHeader}>
        <View style={{ flex: 1 }}>
          {title && (
            <Text style={cardNativeStyles.cardTitle}>
              {title}
            </Text>
          )}
          {subtitle && (
            <Text style={cardNativeStyles.cardSubtitle}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
    );
  };

  /**
   * Render content
   */
  private renderContent = (): React.ReactNode => {
    const { children } = this.props;

    if (!children) return null;

    return (
      <View style={cardNativeStyles.cardContent}>
        {children}
      </View>
    );
  };

  /**
   * Render footer
   */
  private renderFooter = (): React.ReactNode => {
    const { footer } = this.props;

    if (!footer) return null;

    return (
      <View style={cardNativeStyles.cardFooter}>
        {footer}
      </View>
    );
  };

  /**
   * Render image
   */
  private renderImage = (): React.ReactNode => {
    const { image, imageAlt } = this.props;
    const { imageLoaded, imageError } = this.state;

    if (!image) return null;

    return (
      <Image
        source={{ uri: image }}
        style={[
          cardNativeStyles.cardImage,
          this.getImageStyles(),
        ]}
        onLoad={this.handleImageLoad}
        onError={this.handleImageError}
        accessible={true}
        accessibilityRole="image"
        accessibilityLabel={imageAlt || 'Card image'}
      />
    );
  };

  /**
   * Render loading overlay
   */
  private renderLoadingOverlay = (): React.ReactNode => {
    const { loading } = this.props;

    if (!loading) return null;

    return (
      <View style={cardNativeStyles.loadingOverlay}>
        <ActivityIndicator
          style={cardNativeStyles.loadingIndicator}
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
      title,
      subtitle,
      footer,
      image,
      imageAlt,
      imagePosition = 'top',
      size = 'md',
      variant = 'default',
      radius = 'md',
      shadow = true,
      border = true,
      padding = 'md',
      width,
      height,
      minHeight,
      maxHeight,
      disabled = false,
      loading = false,
      clickable = false,
      hoverable = false,
      selected = false,
      testId,
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      autoFocus,
      tabIndex,
      role,
    } = this.props;

    const { isHovered, isPressed } = this.state;

    const containerStyles = this.getContainerStyles();
    const dimensionStyles = {
      ...(width && { width: typeof width === 'number' ? width : parseFloat(width) }),
      ...(height && { height: typeof height === 'number' ? height : parseFloat(height) }),
      ...(minHeight && { minHeight: typeof minHeight === 'number' ? minHeight : parseFloat(minHeight) }),
      ...(maxHeight && { maxHeight: typeof maxHeight === 'number' ? maxHeight : parseFloat(maxHeight) }),
    };

    const radiusStyles = radius !== 'md' ? {
      ...(radius === 'none' && cardNativeStyles.radiusNone),
      ...(radius === 'sm' && cardNativeStyles.radiusSm),
      ...(radius === 'lg' && cardNativeStyles.radiusLg),
      ...(radius === 'xl' && cardNativeStyles.radiusLg),
      ...(radius === 'full' && cardNativeStyles.radiusFull),
    } : {};

    const shadowStyles = !shadow ? cardNativeStyles.shadowNone : {};
    const borderStyles = !border ? cardNativeStyles.borderNone : {};
    const paddingStyles = padding !== 'md' ? {
      ...(padding === 'none' && cardNativeStyles.paddingNone),
      ...(padding === 'sm' && cardNativeStyles.paddingSm),
      ...(padding === 'lg' && cardNativeStyles.paddingLg),
    } : {};

    const imageShouldRenderFirst = imagePosition === 'top' || imagePosition === 'left' || imagePosition === 'background';

    return (
      <Animated.View
        style={[
          containerStyles,
          dimensionStyles,
          radiusStyles,
          shadowStyles,
          borderStyles,
          paddingStyles,
          {
            transform: [
              { scale: this.scaleAnimation },
            ],
          },
        ]}
        accessible={true}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'article'}
        accessibilityState={{
          disabled: disabled,
          busy: loading,
          selected: selected,
        }}
        testID={testId}
      >
        {imageShouldRenderFirst && this.renderImage()}
        
        <View style={{ flex: 1 }}>
          {this.renderHeader()}
          {this.renderContent()}
          {this.renderFooter()}
        </View>

        {!imageShouldRenderFirst && this.renderImage()}
        
        {this.renderLoadingOverlay()}
        
        {clickable && (
          <TouchableOpacity
            style={{
              position: 'absolute' as any,
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'transparent',
            }}
            onPress={this.handlePress}
            onPressIn={this.handlePressIn}
            onPressOut={this.handlePressOut}
            disabled={disabled}
            accessible={false}
            testID={`${testId}-touchable`}
          />
        )}
      </Animated.View>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Card;
