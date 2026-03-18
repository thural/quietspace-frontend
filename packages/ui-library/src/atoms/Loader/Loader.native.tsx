/**
 * Loader Native Component
 *
 * React Native + Unistyles implementation of Loader component with comprehensive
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
import type { IBaseLoaderProps } from './interfaces/Loader.base';
import type { IInteractiveLoaderProps } from './interfaces/Loader.interactive';
import { 
  loaderNativeStyles, 
  getLoaderSizeStyles, 
  getLoaderColorStyles, 
  getLoaderSpeedStyles,
  getLoaderPositioningStyles,
  getLoaderBackgroundStyles,
  getLoaderVariantStyles,
  getLoaderTextStyles,
  getCustomColorStyles,
  getProgressBarStyles
} from './Loader.native.styles';

/**
 * Native Loader Component Props
 * Combines Base + Interactive features for React Native platform
 */
export interface ILoaderNativeProps extends
    IBaseLoaderProps,
    IInteractiveLoaderProps {
  // Inherits ALL functionality from base interfaces
  // Additional native-specific props
  variant?: 'spinner' | 'dots' | 'bars' | 'pulse' | 'wave' | 'progress';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  speed?: 'slow' | 'normal' | 'fast';
  text?: string;
  centered?: boolean;
  fullscreen?: boolean;
  inline?: boolean;
  background?: boolean;
  percent?: number;
  showProgress?: boolean;
  showPercentage?: boolean;
  strokeWidth?: number;
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Loader Component State
 */
interface ILoaderNativeState extends IBaseComponentState {
  isHovered: boolean;
  isFocused: boolean;
  screenWidth: number;
  screenHeight: number;
  animationValue: Animated.Value;
}

/**
 * Loader Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Loader extends BaseClassComponent<ILoaderNativeProps, ILoaderNativeState> {
  static displayName = 'Loader';

  private animatedValues = useRef({
    spinner: new Animated.Value(0),
    dots: [new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)],
    bars: [new Animated.Value(0), new Animated.Value(0), new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)],
    pulse: new Animated.Value(1),
    waves: [new Animated.Value(0), new Animated.Value(0), new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)],
    progress: new Animated.Value(0),
  }).current;

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<ILoaderNativeState> {
    return {
      isHovered: false,
      isFocused: false,
      screenWidth: Dimensions.get('window').width,
      screenHeight: Dimensions.get('window').height,
      animationValue: new Animated.Value(0),
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setupEventListeners();
    this.startAnimations();
    
    const { onAnalytics, name, onAnimationStart } = this.props;
    
    if (onAnalytics) {
      onAnalytics('loader_mount', {
        timestamp: new Date(),
        loaderName: name,
        action: 'mounted',
      });
    }

    if (onAnimationStart) {
      onAnimationStart();
    }
  }

  /**
   * Component will unmount
   */
  componentWillUnmount(): void {
    this.removeEventListeners();
    this.stopAnimations();
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: ILoaderNativeProps): void {
    const { percent, onAnimationComplete } = this.props;
    
    if (prevProps.percent !== percent && percent !== undefined) {
      this.animateProgress(percent);
      
      if (percent === 100 && onAnimationComplete) {
        onAnimationComplete();
      }
    }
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
    const { onLoaderClick, onAnalytics, name, interactive, disabled } = this.props;

    if (disabled || !interactive) return;

    if (onLoaderClick) {
      onLoaderClick({} as any);
    }

    if (onAnalytics) {
      onAnalytics('loader_press', {
        timestamp: new Date(),
        loaderName: name,
        action: 'pressed',
      });
    }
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
    const { disabled } = this.props;

    if (disabled) return;

    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Start animations
   */
  private startAnimations = (): void => {
    const { variant = 'spinner', speed = 'normal' } = this.props;
    const speedDuration = this.getSpeedDuration(speed);

    switch (variant) {
      case 'spinner':
        this.startSpinnerAnimation(speedDuration);
        break;
      case 'dots':
        this.startDotsAnimation(speedDuration);
        break;
      case 'bars':
        this.startBarsAnimation(speedDuration);
        break;
      case 'pulse':
        this.startPulseAnimation(speedDuration);
        break;
      case 'wave':
        this.startWaveAnimation(speedDuration);
        break;
      case 'progress':
        if (this.props.percent !== undefined) {
          this.animateProgress(this.props.percent);
        }
        break;
    }
  };

  /**
   * Stop animations
   */
  private stopAnimations = (): void => {
    Object.values(this.animatedValues).forEach(value => {
      if (Array.isArray(value)) {
        value.forEach(v => v.stopAnimation());
      } else {
        value.stopAnimation();
      }
    });
  };

  /**
   * Get speed duration
   */
  private getSpeedDuration = (speed: 'slow' | 'normal' | 'fast'): number => {
    switch (speed) {
      case 'slow':
        return 2000;
      case 'normal':
        return 1000;
      case 'fast':
        return 500;
      default:
        return 1000;
    }
  };

  /**
   * Start spinner animation
   */
  private startSpinnerAnimation = (duration: number): void => {
    Animated.loop(
      Animated.timing(this.animatedValues.spinner, {
        toValue: 1,
        duration,
        useNativeDriver: true,
      })
    ).start();
  };

  /**
   * Start dots animation
   */
  private startDotsAnimation = (duration: number): void => {
    const animations = this.animatedValues.dots.map((value, index) =>
      Animated.sequence([
        Animated.timing(value, {
          toValue: 1,
          duration: duration / 3,
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: 0,
          duration: duration / 3,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.loop(
      Animated.stagger(duration / 6, animations)
    ).start();
  };

  /**
   * Start bars animation
   */
  private startBarsAnimation = (duration: number): void => {
    const animations = this.animatedValues.bars.map((value, index) =>
      Animated.sequence([
        Animated.timing(value, {
          toValue: 1,
          duration: duration / 2,
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: 0.3,
          duration: duration / 2,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.loop(
      Animated.stagger(duration / 10, animations)
    ).start();
  };

  /**
   * Start pulse animation
   */
  private startPulseAnimation = (duration: number): void => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(this.animatedValues.pulse, {
          toValue: 0.5,
          duration: duration / 2,
          useNativeDriver: true,
        }),
        Animated.timing(this.animatedValues.pulse, {
          toValue: 1,
          duration: duration / 2,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  /**
   * Start wave animation
   */
  private startWaveAnimation = (duration: number): void => {
    const animations = this.animatedValues.waves.map((value, index) =>
      Animated.sequence([
        Animated.timing(value, {
          toValue: 1,
          duration: duration / 2,
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: 0.3,
          duration: duration / 2,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.loop(
      Animated.stagger(duration / 10, animations)
    ).start();
  };

  /**
   * Animate progress
   */
  private animateProgress = (percent: number): void => {
    Animated.timing(this.animatedValues.progress, {
      toValue: percent / 100,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { 
      centered,
      fullscreen,
      inline,
      background,
      color,
      interactive
    } = this.props;

    const { isHovered, isFocused } = this.state;

    const positioningStyles = getLoaderPositioningStyles(centered, fullscreen, inline);
    const backgroundStyles = getLoaderBackgroundStyles(background);
    const colorStyles = getLoaderColorStyles(color);

    return {
      ...loaderNativeStyles.loaderContainer,
      ...positioningStyles,
      ...backgroundStyles,
      ...colorStyles,
      ...(interactive && loaderNativeStyles.loaderInteractive),
      ...(isHovered && loaderNativeStyles.loaderHovered),
      ...(isFocused && loaderNativeStyles.loaderFocused),
    };
  };

  /**
   * Render spinner variant
   */
  private renderSpinner = (): React.ReactNode => {
    const { size = 'md', color = 'primary' } = this.props;
    const sizeStyles = getLoaderSizeStyles(size);
    const colorStyles = getLoaderColorStyles(color);

    return (
      <Animated.View
        style={[
          loaderNativeStyles.spinner,
          sizeStyles,
          colorStyles,
          {
            transform: [
              {
                rotate: this.animatedValues.spinner.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0deg', '360deg'],
                }),
              },
            ],
          },
        ]}
      />
    );
  };

  /**
   * Render dots variant
   */
  private renderDots = (): React.ReactNode => {
    const { color = 'primary' } = this.props;
    const colorStyles = getLoaderColorStyles(color);

    return (
      <View style={loaderNativeStyles.dotsContainer}>
        {[0, 1, 2].map((index) => (
          <Animated.View
            key={index}
            style={[
              loaderNativeStyles.dot,
              colorStyles,
              {
                opacity: this.animatedValues.dots[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 1],
                }),
                transform: [
                  {
                    scale: this.animatedValues.dots[index].interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.8, 1.2],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}
      </View>
    );
  };

  /**
   * Render bars variant
   */
  private renderBars = (): React.ReactNode => {
    const { color = 'primary' } = this.props;
    const colorStyles = getLoaderColorStyles(color);

    return (
      <View style={loaderNativeStyles.barsContainer}>
        {[0, 1, 2, 3, 4].map((index) => (
          <Animated.View
            key={index}
            style={[
              loaderNativeStyles.bar,
              colorStyles,
              {
                opacity: this.animatedValues.bars[index].interpolate({
                  inputRange: [0.3, 1],
                  outputRange: [0.3, 1],
                }),
                transform: [
                  {
                    scaleY: this.animatedValues.bars[index].interpolate({
                      inputRange: [0.3, 1],
                      outputRange: [0.5, 1],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}
      </View>
    );
  };

  /**
   * Render pulse variant
   */
  private renderPulse = (): React.ReactNode => {
    const { color = 'primary' } = this.props;
    const colorStyles = getLoaderColorStyles(color);

    return (
      <Animated.View
        style={[
          loaderNativeStyles.pulse,
          colorStyles,
          {
            opacity: this.animatedValues.pulse,
            transform: [
              {
                scale: this.animatedValues.pulse,
              },
            ],
          },
        ]}
      />
    );
  };

  /**
   * Render wave variant
   */
  private renderWave = (): React.ReactNode => {
    const { color = 'primary' } = this.props;
    const colorStyles = getLoaderColorStyles(color);

    return (
      <View style={loaderNativeStyles.waveContainer}>
        {[0, 1, 2, 3, 4].map((index) => (
          <Animated.View
            key={index}
            style={[
              loaderNativeStyles.wave,
              colorStyles,
              {
                opacity: this.animatedValues.waves[index].interpolate({
                  inputRange: [0.3, 1],
                  outputRange: [0.3, 1],
                }),
                transform: [
                  {
                    scaleY: this.animatedValues.waves[index].interpolate({
                      inputRange: [0.3, 1],
                      outputRange: [0.5, 1],
                    }),
                  },
                ],
              },
            ]}
          />
        ))}
      </View>
    );
  };

  /**
   * Render progress variant
   */
  private renderProgress = (): React.ReactNode => {
    const { percent = 0, showProgress = true, showPercentage = false } = this.props;

    return (
      <View style={loaderNativeStyles.progressContainer}>
        <Animated.View
          style={[
            loaderNativeStyles.progressBar,
            {
              width: this.animatedValues.progress.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
        {showProgress && showPercentage && (
          <Text style={loaderNativeStyles.loaderText}>
            {Math.round(percent)}%
          </Text>
        )}
      </View>
    );
  };

  /**
   * Render loader variant
   */
  private renderLoaderVariant = (): React.ReactNode => {
    const { variant = 'spinner' } = this.props;

    switch (variant) {
      case 'dots':
        return this.renderDots();
      case 'bars':
        return this.renderBars();
      case 'pulse':
        return this.renderPulse();
      case 'wave':
        return this.renderWave();
      case 'progress':
        return this.renderProgress();
      case 'spinner':
      default:
        return this.renderSpinner();
    }
  };

  /**
   * Render loader text
   */
  private renderLoaderText = (): React.ReactNode => {
    const { text, inline } = this.props;

    if (!text) return null;

    const textStyles = getLoaderTextStyles(inline);

    return <Text style={textStyles}>{text}</Text>;
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const {
      text,
      inline,
      interactive,
      disabled,
      testId,
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      // Event handlers are handled separately
      onLoaderClick,
      onAnimationStart,
      onAnimationComplete,
      // Style props are handled separately
      variant,
      size,
      color,
      speed,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

    const LoaderContainer = interactive ? TouchableOpacity : View;

    return (
      <LoaderContainer
        style={containerStyles}
        onPress={interactive ? this.handlePress : undefined}
        onPressIn={interactive ? this.handlePressIn : undefined}
        onPressOut={interactive ? this.handlePressOut : undefined}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        disabled={disabled}
        accessible={true}
        accessibilityLabel={accessibilityLabel || text || 'Loading'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'progressbar'}
        accessibilityState={{
          busy: true,
        }}
        testID={testId}
      >
        {/* Loader variant */}
        {this.renderLoaderVariant()}

        {/* Loader text */}
        {this.renderLoaderText()}
      </LoaderContainer>
    );
  }

  // Private property to store dimensions change listener
  private dimensionsChangeListener?: any;
}

export default Loader;
