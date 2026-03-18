/**
 * Text Native Component
 *
 * React Native + Unistyles implementation of Text component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text as RNText,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { TypographyProps } from '../../utils/types';
import { 
  textNativeStyles, 
  getTextVariantStyles, 
  getFontWeightStyles, 
  getTextAlignmentStyles,
  getTextTransformStyles,
  getTextDecorationStyles,
  getTextSizeStyles,
  getLineHeightStyles,
  getLetterSpacingStyles,
  getTextTruncationStyles,
  getTextStateStyles,
  getColorStyles,
  getResponsiveTextStyles,
  getFontFamilyStyles
} from './Text.native.styles';

/**
 * Native Text Component Props
 * Extends TypographyProps for React Native platform
 */
export interface ITextNativeProps extends TypographyProps {
  // Inherits ALL functionality from TypographyProps
  // Additional native-specific props
  numberOfLines?: number;
  selectable?: boolean;
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
  allowFontScaling?: boolean;
  adjustsFontSizeToFit?: boolean;
  minimumFontScale?: number;
  maxFontSizeMultiplier?: number;
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Text Component State
 */
interface ITextNativeState extends IBaseComponentState {
  isHovered: boolean;
  isFocused: boolean;
  screenWidth: number;
  screenHeight: number;
  animatedValue: Animated.Value;
}

/**
 * Text Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Text extends BaseClassComponent<ITextNativeProps, ITextNativeState> {
  static displayName = 'Text';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ITextNativeState> {
    return {
      isHovered: false,
      isFocused: false,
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
      onAnalytics('text_mount', {
        timestamp: new Date(),
        textName: name,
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
      onAnalytics('text_press', {
        timestamp: new Date(),
        textName: name,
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
   * Get text styles
   */
  private getTextStyles = () => {
    const { 
      variant = 'body1',
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      fontFamily,
      style
    } = this.props;

    const { isHovered, isFocused, screenWidth } = this.state;

    const variantStyles = getTextVariantStyles(variant);
    const weightStyles = getFontWeightStyles(weight);
    const alignmentStyles = getTextAlignmentStyles(textAlign);
    const transformStyles = getTextTransformStyles(textTransform);
    const decorationStyles = getTextDecorationStyles(textDecoration);
    const sizeStyles = getTextSizeStyles(size);
    const lineHeightStyles = getLineHeightStyles(lineHeight);
    const letterSpacingStyles = getLetterSpacingStyles(letterSpacing);
    const truncationStyles = getTextTruncationStyles(truncate, lineClamp);
    const stateStyles = getTextStateStyles(isHovered, isFocused, this.props.disabled, this.props.loading);
    const colorStyles = getColorStyles(color);
    const responsiveStyles = getResponsiveTextStyles(screenWidth);
    const fontFamilyStyles = getFontFamilyStyles(fontFamily);

    return {
      ...textNativeStyles.textBase,
      ...variantStyles,
      ...weightStyles,
      ...alignmentStyles,
      ...transformStyles,
      ...decorationStyles,
      ...sizeStyles,
      ...lineHeightStyles,
      ...letterSpacingStyles,
      ...truncationStyles,
      ...stateStyles,
      ...colorStyles,
      ...responsiveStyles,
      ...fontFamilyStyles,
      ...(style && typeof style === 'object' ? style : {}),
    };
  };

  /**
   * Get text props for React Native Text component
   */
  private getTextProps = () => {
    const {
      variant,
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      numberOfLines,
      selectable,
      ellipsizeMode,
      allowFontScaling,
      adjustsFontSizeToFit,
      minimumFontScale,
      maxFontSizeMultiplier,
      // Props handled separately
      children,
      as,
      className,
      testId,
      id,
      onClick,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      style,
      ...restProps
    } = this.props;

    const textProps: any = {
      style: this.getTextStyles(),
      selectable: selectable !== false,
      allowFontScaling: allowFontScaling !== false,
      adjustsFontSizeToFit: adjustsFontSizeToFit || false,
      minimumFontScale: minimumFontScale || 0.5,
      maxFontSizeMultiplier: maxFontSizeMultiplier || 2,
      ...restProps,
    };

    // Handle numberOfLines from lineClamp
    if (lineClamp && !numberOfLines) {
      textProps.numberOfLines = lineClamp;
    } else if (numberOfLines) {
      textProps.numberOfLines = numberOfLines;
    }

    // Handle ellipsizeMode
    if (ellipsizeMode) {
      textProps.ellipsizeMode = ellipsizeMode;
    }

    // Handle truncation
    if (truncate && !textProps.numberOfLines) {
      textProps.numberOfLines = 1;
    }

    return textProps;
  };

  /**
   * Render text content
   */
  private renderTextContent = (): React.ReactNode => {
    const { children } = this.props;
    const textProps = this.getTextProps();

    return (
      <Animated.Text
        {...textProps}
        style={[
          textProps.style,
          {
            opacity: this.state.animatedValue,
          },
        ]}
      >
        {children}
      </Animated.Text>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      as = 'Text',
      onClick,
      disabled,
      testId,
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      // Style props are handled separately
      variant,
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      numberOfLines,
      selectable,
      ellipsizeMode,
      allowFontScaling,
      adjustsFontSizeToFit,
      minimumFontScale,
      maxFontSizeMultiplier,
      style,
      ...restProps
    } = this.props;

    const TextComponent = onClick ? TouchableOpacity : RNText;
    const textProps = this.getTextProps();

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
          accessibilityLabel={accessibilityLabel || (typeof children === 'string' ? children : 'Text')}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole || 'text'}
          accessibilityState={{
            disabled: disabled,
          }}
          testID={testId}
          style={textProps.style}
          {...restProps}
        >
          {this.renderTextContent()}
        </TouchableOpacity>
      );
    }

    // Non-interactive text
    return (
      <Animated.Text
        {...textProps}
        accessible={true}
        accessibilityLabel={accessibilityLabel || (typeof children === 'string' ? children : 'Text')}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'text'}
        accessibilityState={{
          disabled: disabled,
        }}
        testID={testId}
        style={[
          textProps.style,
          {
            opacity: this.state.animatedValue,
          },
        ]}
        {...restProps}
      >
        {children}
      </Animated.Text>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Text;
