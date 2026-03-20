/**
 * Progress Native Component
 *
 * React Native + Unistyles implementation of Progress component with comprehensive
 * mobile functionality and native performance optimizations.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - Native Multiplatform Architecture
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
} from 'react-native';
import { StyleSheet as Unistyles } from 'react-native-unistyles';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseProgressProps, ProgressVariant, ProgressSize, ProgressType, ProgressStatus, ProgressShape } from './interfaces/IProgress.base';
import { 
  progressNativeStyles, 
  getProgressContainerStyles, 
  getProgressBarContainerStyles,
  getProgressBarStyles,
  getCircularProgressStyles,
  getStepsProgressStyles,
  getProgressColor
} from './Progress.native.styles';

/**
 * Native Progress Component Props
 * Extends IBaseProgressProps for React Native platform
 */
export interface IProgressNativeProps extends IBaseProgressProps {
  // Inherits ALL functionality from IBaseProgressProps
  // Additional native-specific props
  testId?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
}

/**
 * Native Progress Component State
 */
interface IProgressNativeState extends IBaseComponentState {
  percent: number;
  isActive: boolean;
  isPaused: boolean;
  isCompleted: boolean;
  animatedValue: Animated.Value;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
  mounted: boolean;
  currentStep: number;
}

/**
 * Progress Native Component
 * 
 * React Native implementation using Unistyles for styling
 * with comprehensive mobile functionality and accessibility.
 */
export class Progress extends BaseClassComponent<IProgressNativeProps, IProgressNativeState> {
  static displayName = 'Progress';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IProgressNativeState> {
    return {
      percent: 0,
      isActive: false,
      isPaused: false,
      isCompleted: false,
      animatedValue: new Animated.Value(0),
      hasError: false,
      isValid: true,
      validationTriggered: false,
      mounted: false,
      currentStep: 0,
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    const { onAnalytics, name } = this.props;

    this.setState({ mounted: true });

    if (onAnalytics) {
      onAnalytics('progress_mount', {
        timestamp: new Date(),
        value: this.props.percent || 0,
        fieldName: name,
        action: 'mounted',
      });
    }

    this.validateProgress(this.props.percent || 0);
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: IProgressNativeProps): void {
    const { percent, onValidation, onAnalytics, name } = this.props;
    const { percent: prevPercent } = prevProps;

    // Validate when percent changes
    if (percent !== prevPercent && onValidation) {
      this.validateProgress(percent || 0);
    }

    // Track analytics when percent changes
    if (percent !== prevPercent && onAnalytics) {
      onAnalytics('progress_change', {
        timestamp: new Date(),
        value: percent || 0,
        fieldName: name,
        action: 'value_change',
      });
    }

    // Update current step for steps type
    if (this.props.type === 'steps' && this.props.steps) {
      this.updateCurrentStep(percent || 0);
    }

    // Animate progress value change
    if (percent !== prevPercent) {
      this.setState({ percent: percent || 0 });
      this.animateProgress(percent || 0);
    }
  }

  /**
   * Validate progress
   */
  private validateProgress = (percent: number): void => {
    const { onValidation, onFormChange, name } = this.props;

    if (onValidation) {
      const validation = onValidation(percent);

      this.setState({
        isValid: validation.isValid,
        hasError: validation.hasError || !validation.isValid,
        errorMessage: validation.error,
        validationTriggered: true,
      });

      // Update form if integrated
      if (onFormChange && name) {
        onFormChange(name, percent);
      }
    } else if (percent < 0 || percent > 100) {
      // Basic validation
      this.setState({
        isValid: false,
        hasError: true,
        errorMessage: 'Progress percent must be between 0 and 100',
        validationTriggered: true,
      });
    }
  };

  /**
   * Update current step for steps type
   */
  private updateCurrentStep = (percent: number): void => {
    const { steps } = this.props;
    if (!steps) return;

    const step = Math.floor((percent / 100) * steps);
    this.setState({ currentStep: Math.min(step, steps - 1) });
  };

  /**
   * Animate progress value
   */
  private animateProgress = (toValue: number): void => {
    const { animationDuration = 300 } = this.props;

    Animated.timing(this.state.animatedValue, {
      toValue,
      duration: animationDuration,
      useNativeDriver: false,
    }).start();
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IProgressNativeState> {
    return {
      hasError: true,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    this.setState({
      hasError: true,
    });
  }

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { disabled = false } = this.props;
    const { hasError } = this.state;

    const containerStyles = getProgressContainerStyles(disabled);

    return {
      ...progressNativeStyles.progressContainer,
      ...containerStyles,
      ...(hasError && {}),
    };
  };

  /**
   * Get progress bar styles
   */
  private getProgressBarStyles = () => {
    const { 
      size = 'md', 
      variant = 'default',
      shape = 'round',
      striped,
      stripedAnimated,
      indeterminate 
    } = this.props;
    const { percent } = this.state;

    return getProgressBarStyles(size, variant, shape, percent, striped, stripedAnimated, indeterminate);
  };

  /**
   * Get progress bar container styles
   */
  private getProgressBarContainerStyles = () => {
    const { size = 'md', shape = 'round', trailColor } = this.props;

    return getProgressBarContainerStyles(size, shape, trailColor);
  };

  /**
   * Get circular progress styles
   */
  private getCircularProgressStyles = () => {
    const { size = 'md', strokeWidth = 8, trailColor, variant = 'default' } = this.props;
    const { percent, hasError } = this.state;

    return getCircularProgressStyles(size, strokeWidth, trailColor, variant, hasError, percent);
  };

  /**
   * Get steps progress styles
   */
  private getStepsProgressStyles = () => {
    const { steps = 5 } = this.props;
    const { currentStep } = this.state;

    return getStepsProgressStyles(steps, currentStep);
  };

  /**
   * Get progress color
   */
  private getProgressColor = (): string => {
    const { variant = 'default', strokeColor } = this.props;
    const { hasError } = this.state;

    if (strokeColor) {
      return Array.isArray(strokeColor) ? strokeColor[0] : strokeColor;
    }

    return getProgressColor(variant, hasError);
  };

  /**
   * Format progress text
   */
  private formatProgressText = (): string => {
    const { format, showPercent = true } = this.props;
    const { percent } = this.state;

    if (format) {
      return String(format(percent));
    }

    if (showPercent) {
      return `${Math.round(percent)}%`;
    }

    return String(Math.round(percent));
  };

  /**
   * Render linear progress
   */
  private renderLinearProgress = (): React.ReactNode => {
    const { showInfo = true, showLabel, label, description } = this.props;
    const { percent } = this.state;

    return (
      <View style={this.getProgressBarContainerStyles()}>
        <Animated.View 
          style={[
            this.getProgressBarStyles(),
            {
              width: this.state.animatedValue.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
              }),
            },
          ]} 
        />
        {showInfo && (
          <Text style={progressNativeStyles.progressText}>
            {this.formatProgressText()}
          </Text>
        )}
        {showLabel && label && (
          <Text style={progressNativeStyles.progressLabel}>
            {label}
          </Text>
        )}
        {description && (
          <Text style={progressNativeStyles.progressDescription}>
            {description}
          </Text>
        )}
      </View>
    );
  };

  /**
   * Render circular progress
   */
  private renderCircularProgress = (): React.ReactNode => {
    const { showInfo = true } = this.props;
    const { percent } = this.state;
    const styles = this.getCircularProgressStyles();

    return (
      <View style={progressNativeStyles.progressCircularContainer}>
        <View style={{
          width: styles.radius * 2,
          height: styles.radius * 2,
        }}>
          {/* Background circle */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: styles.radius * 2,
              height: styles.radius * 2,
              borderRadius: styles.radius,
              borderWidth: styles.strokeWidth,
              borderColor: styles.trailColor,
              backgroundColor: 'transparent',
            }}
          />
          {/* Progress circle */}
          <Animated.View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: styles.radius * 2,
              height: styles.radius * 2,
              borderRadius: styles.radius,
              borderWidth: styles.strokeWidth,
              borderColor: this.getProgressColor(),
              backgroundColor: 'transparent',
              borderTopColor: 'transparent',
              borderRightColor: 'transparent',
              borderBottomColor: 'transparent',
              transform: [
                {
                  rotate: this.state.animatedValue.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['-90deg', '270deg'],
                  }),
                },
              ],
            }}
          />
        </View>
        {showInfo && (
          <Text style={progressNativeStyles.progressCircularText}>
            {this.formatProgressText()}
          </Text>
        )}
      </View>
    );
  };

  /**
   * Render dashboard progress
   */
  private renderDashboardProgress = (): React.ReactNode => {
    const { showInfo = true } = this.props;
    const { percent } = this.state;
    const styles = this.getCircularProgressStyles();

    return (
      <View style={progressNativeStyles.progressDashboardContainer}>
        <View style={{
          width: styles.radius * 2,
          height: styles.radius,
        }}>
          {/* Background arc */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: styles.radius * 2,
              height: styles.radius,
              borderTopLeftRadius: styles.radius,
              borderTopRightRadius: styles.radius,
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
              borderWidth: styles.strokeWidth,
              borderColor: styles.trailColor,
              backgroundColor: 'transparent',
              borderLeftColor: 'transparent',
              borderRightColor: 'transparent',
              borderBottomColor: 'transparent',
            }}
          />
          {/* Progress arc */}
          <Animated.View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: styles.radius * 2,
              height: styles.radius,
              borderTopLeftRadius: styles.radius,
              borderTopRightRadius: styles.radius,
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
              borderWidth: styles.strokeWidth,
              borderColor: this.getProgressColor(),
              backgroundColor: 'transparent',
              borderLeftColor: 'transparent',
              borderRightColor: 'transparent',
              borderBottomColor: 'transparent',
              transform: [
                {
                  rotate: this.state.animatedValue.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0deg', '180deg'],
                  }),
                },
              ],
            }}
          />
        </View>
        {showInfo && (
          <Text style={progressNativeStyles.progressDashboardText}>
            {this.formatProgressText()}
          </Text>
        )}
      </View>
    );
  };

  /**
   * Render steps progress
   */
  private renderStepsProgress = (): React.ReactNode => {
    const { stepLabels, showStepLabels = true } = this.props;
    const styles = this.getStepsProgressStyles();

    return (
      <View style={progressNativeStyles.progressStepsContainer}>
        {Array.from({ length: styles.steps }).map((_, index) => {
          const isActive = index === styles.currentStep;
          const isCompleted = index < styles.currentStep;

          return (
            <View key={index} style={progressNativeStyles.progressStep}>
              <View
                style={[
                  progressNativeStyles.progressStepCircle,
                  ...(isActive ? [progressNativeStyles.progressStepCircleActive] : []),
                  ...(isCompleted ? [progressNativeStyles.progressStepCircleCompleted] : []),
                ]}
              >
                <Text style={{
                  color: (isActive || isCompleted) ? ColorTokens.white : ColorTokens.textSecondary,
                  fontSize: TypographyTokens.bodySmall.fontSize,
                  fontWeight: TypographyTokens.bodySmall.fontWeight,
                }}>
                  {isCompleted ? '✓' : index + 1}
                </Text>
              </View>
              {showStepLabels && stepLabels && stepLabels[index] && (
                <Text style={progressNativeStyles.progressStepLabel}>
                  {stepLabels[index]}
                </Text>
              )}
              {index < styles.steps - 1 && (
                <View
                  style={[
                    progressNativeStyles.progressStepLine,
                    ...(isCompleted ? [progressNativeStyles.progressStepLineCompleted] : []),
                  ]}
                />
              )}
            </View>
          );
        })}
      </View>
    );
  };

  /**
   * Render icons
   */
  private renderIcons = (): React.ReactNode => {
    const { successIcon, errorIcon, activeIcon } = this.props;
    const { isCompleted, hasError, isActive } = this.state;

    if (isCompleted && successIcon) {
      return (
        <View style={progressNativeStyles.progressIcon}>
          <View style={progressNativeStyles.progressSuccessIcon}>
            {successIcon}
          </View>
        </View>
      );
    }

    if (hasError && errorIcon) {
      return (
        <View style={progressNativeStyles.progressIcon}>
          <View style={progressNativeStyles.progressErrorIcon}>
            {errorIcon}
          </View>
        </View>
      );
    }

    if (isActive && activeIcon) {
      return (
        <View style={progressNativeStyles.progressIcon}>
          <View style={progressNativeStyles.progressActiveIcon}>
            {activeIcon}
          </View>
        </View>
      );
    }

    return null;
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View style={progressNativeStyles.progressLoading} testID={testId}>
        <View style={progressNativeStyles.progressLoadingPlaceholder} />
      </View>
    );
  };

  /**
   * Render error fallback
   */
  private renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <View
        style={[
          progressNativeStyles.progressErrorFallback,
          this.getContainerStyles(),
        ]}
        accessible={true}
        accessibilityRole="alert"
        accessibilityLabel="Progress Error"
        accessibilityLiveRegion="polite"
        testID={testId}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
          Progress Error
        </Text>
        <Text style={{ fontSize: 14, color: '#fff' }}>
          Progress encountered an error. Please check console for details.
        </Text>
      </View>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError, mounted } = this.state;
    const { 
      className, 
      testId = 'progress',
      accessibilityLabel,
      accessibilityHint,
      accessibilityRole,
      style,
      type = 'line',
      enableFocusManagement,
      // Style props are handled separately
      theme,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

    // Error boundary fallback
    if (hasError) {
      return this.renderErrorFallback();
    }

    // Loading state
    if (!mounted) {
      return this.renderLoading();
    }

    return (
      <View
        style={{ ...containerStyles, ...style }}
        accessible={true}
        accessibilityLabel={accessibilityLabel || this.props.label || 'Progress'}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole || 'progressbar'}
        accessibilityValue={{
          min: 0,
          max: 100,
          now: this.state.percent,
        }}
        testID={testId}
        {...restProps}
      >
        {this.renderIcons()}
        
        {type === 'line' && this.renderLinearProgress()}
        {type === 'circle' && this.renderCircularProgress()}
        {type === 'dashboard' && this.renderDashboardProgress()}
        {type === 'semicircle' && this.renderDashboardProgress()}
        {type === 'steps' && this.renderStepsProgress()}
        
        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <View style={progressNativeStyles.progressFocusIndicator} />
        )}

        {/* Accessibility Announcements */}
        {this.state.hasError && this.state.errorMessage && (
          <View
            style={progressNativeStyles.progressSrOnly}
            accessible={true}
            accessibilityRole="status"
            accessibilityLiveRegion="polite"
          >
            <Text>{`Error: ${this.state.errorMessage}`}</Text>
          </View>
        )}
      </View>
    );
  }
}

export default Progress;
