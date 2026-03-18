/**
 * Progress RSD Component
 *
 * React Strict DOM implementation of Progress component with comprehensive functionality.
 * Provides accessible progress indicators with validation, analytics, and enterprise features.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React, { ChangeEvent, FocusEvent } from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseProgressProps, ProgressVariant, ProgressSize, ProgressType, ProgressStatus, ProgressShape } from './interfaces/IProgress.base';
import { progressStyles } from './Progress.rsd.styles';

/**
 * Progress RSD Component State
 */
interface IProgressRsdState extends IBaseComponentState {
  percent: number;
  isActive: boolean;
  isPaused: boolean;
  isCompleted: boolean;
  hasError: boolean;
  errorMessage?: string;
  isValid: boolean;
  validationTriggered: boolean;
  mounted: boolean;
  currentStep: number;
}

/**
 * Progress RSD Component Props
 */
interface IProgressRsdProps extends IBaseProgressProps {
  // Inherits all props from IBaseProgressProps
}

/**
 * Progress RSD Component
 * 
 * Multiplatform progress using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Progress extends BaseClassComponent<IProgressRsdProps, IProgressRsdState> {
  static displayName = 'Progress';

  private progressRef = React.createRef<HTMLDivElement>();
  private svgRef = React.createRef<SVGSVGElement>();

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IProgressRsdState> {
    return {
      percent: 0,
      isActive: false,
      isPaused: false,
      isCompleted: false,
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
  componentDidUpdate(prevProps: IProgressRsdProps): void {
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
   * Handle change event
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange, onAnalytics, name, clickAnimation, preventDefault, stopPropagation } = this.props;
    const value = parseFloat(event.target.value);

    // Handle interaction config
    if (preventDefault) {
      event.preventDefault();
    }
    if (stopPropagation) {
      event.stopPropagation();
    }

    // Validate the new value
    this.validateProgress(value);
    this.setState({ percent: value });

    // Handle click animation
    if (clickAnimation && clickAnimation !== 'none') {
      this.animateClick(clickAnimation);
    }

    // Call base handler
    if (onChange) {
      onChange(event);
    }

    // Analytics tracking
    if (onAnalytics) {
      onAnalytics('progress_user_change', {
        timestamp: new Date(),
        value,
        fieldName: name,
        action: 'user_change',
      });
    }
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: FocusEvent<HTMLDivElement>): void => {
    const { enableFocusManagement, onAnalytics, name, onFocus } = this.props;

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('progress_focus', {
          timestamp: new Date(),
          value: this.props.percent || 0,
          fieldName: name,
          action: 'focused',
        });
      }
    }

    // Call base handler if exists
    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: FocusEvent<HTMLDivElement>): void => {
    const { enableFocusManagement, onAnalytics, name, onBlur } = this.props;

    if (enableFocusManagement) {
      // Focus management logic would go here
      if (onAnalytics) {
        onAnalytics('progress_blur', {
          timestamp: new Date(),
          value: this.props.percent || 0,
          fieldName: name,
          action: 'blurred',
        });
      }
    }

    // Call base handler if exists
    if (onBlur) {
      onBlur(event);
    }
  };

  /**
   * Animate click
   */
  private animateClick = (animation: string): void => {
    const element = this.progressRef.current;

    if (element) {
      element.classList.add(`progress--${animation}`);
      setTimeout(() => {
        element.classList.remove(`progress--${animation}`);
      }, 300);
    }
  };

  /**
   * Get container styles
   */
  private getContainerStyles = () => {
    const { disabled } = this.props;
    const { hasError } = this.state;

    const baseStyles = progressStyles.progressContainer;
    const stateStyles = {
      ...(disabled && { opacity: 0.6, pointerEvents: 'none' }),
      ...(hasError && {}),
    };

    return {
      ...baseStyles,
      ...stateStyles,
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

    const baseStyles = progressStyles.progressBar;
    const variantStyles = variant === 'success' ? progressStyles.progressBarSuccess :
                          variant === 'error' ? progressStyles.progressBarError :
                          variant === 'warning' ? progressStyles.progressBarWarning :
                          variant === 'info' ? progressStyles.progressBarInfo :
                          variant === 'secondary' ? progressStyles.progressBarSecondary : {};
    const sizeStyles = size === 'xs' ? progressStyles.progressBarXs :
                     size === 'sm' ? progressStyles.progressBarSm :
                     size === 'lg' ? progressStyles.progressBarLg :
                     size === 'xl' ? progressStyles.progressBarXl : {};
    const shapeStyles = shape === 'square' ? progressStyles.progressSquare :
                      shape === 'round' ? progressStyles.progressRound : {};
    const animationStyles = {
      ...(striped && progressStyles.progressBarStriped),
      ...(striped && stripedAnimated && progressStyles.progressBarAnimated),
      ...(indeterminate && progressStyles.progressBarIndeterminate),
    };

    return {
      ...baseStyles,
      ...variantStyles,
      ...sizeStyles,
      ...shapeStyles,
      ...animationStyles,
      width: `${Math.min(100, Math.max(0, percent))}%`,
    };
  };

  /**
   * Get progress bar container styles
   */
  private getProgressBarContainerStyles = () => {
    const { size = 'md', shape = 'round', trailColor } = this.props;

    const baseStyles = progressStyles.progressBarContainer;
    const sizeStyles = size === 'xs' ? progressStyles.progressBarContainerXs :
                     size === 'sm' ? progressStyles.progressBarContainerSm :
                     size === 'lg' ? progressStyles.progressBarContainerLg :
                     size === 'xl' ? progressStyles.progressBarContainerXl : {};
    const shapeStyles = shape === 'square' ? progressStyles.progressSquare :
                      shape === 'round' ? progressStyles.progressRound : {};
    const colorStyles = trailColor ? { backgroundColor: trailColor } : {};

    return {
      ...baseStyles,
      ...sizeStyles,
      ...shapeStyles,
      ...colorStyles,
    };
  };

  /**
   * Get circular progress styles
   */
  private getCircularProgressStyles = () => {
    const { size = 'md', strokeWidth = 8, trailColor } = this.props;
    const { percent } = this.state;

    const radius = size === 'xs' ? 16 : size === 'sm' ? 24 : size === 'lg' ? 40 : size === 'xl' ? 48 : 32;
    const normalizedRadius = radius - strokeWidth / 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference;

    return {
      radius,
      normalizedRadius,
      circumference,
      strokeDashoffset,
      strokeWidth,
      trailColor: trailColor || '#f0f0f0',
      strokeColor: this.getProgressColor(),
    };
  };

  /**
   * Get steps progress styles
   */
  private getStepsProgressStyles = () => {
    const { steps = 5, showStepIndicators = true, showStepLabels = true } = this.props;
    const { currentStep } = this.state;

    return {
      steps,
      currentStep,
      showStepIndicators,
      showStepLabels,
    };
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

    if (hasError) return '#dc3545';

    switch (variant) {
      case 'success': return '#28a745';
      case 'error': return '#dc3545';
      case 'warning': return '#ffc107';
      case 'info': return '#17a2b8';
      case 'secondary': return '#6c757d';
      default: return '#007acc';
    }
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
      <div style={this.getProgressBarContainerStyles()}>
        <div style={this.getProgressBarStyles()} />
        {showInfo && (
          <div style={progressStyles.progressText}>
            {this.formatProgressText()}
          </div>
        )}
        {showLabel && label && (
          <div style={progressStyles.progressLabel}>
            {label}
          </div>
        )}
        {description && (
          <div style={progressStyles.progressDescription}>
            {description}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render circular progress
   */
  private renderCircularProgress = (): React.ReactNode => {
    const { showInfo = true, size = 'md' } = this.props;
    const { percent } = this.state;
    const styles = this.getCircularProgressStyles();

    return (
      <div style={progressStyles.progressCircularContainer}>
        <svg
          ref={this.svgRef}
          width={styles.radius * 2}
          height={styles.radius * 2}
          style={progressStyles.progressCircularSvg}
        >
          <circle
            stroke={styles.trailColor}
            fill="transparent"
            strokeWidth={styles.strokeWidth}
            r={styles.normalizedRadius}
            cx={styles.radius}
            cy={styles.radius}
          />
          <circle
            stroke={styles.strokeColor}
            fill="transparent"
            strokeWidth={styles.strokeWidth}
            strokeDasharray={styles.circumference + ' ' + styles.circumference}
            style={{ strokeDashoffset: styles.strokeDashoffset }}
            r={styles.normalizedRadius}
            cx={styles.radius}
            cy={styles.radius}
            style={progressStyles.progressCircularCircle}
          />
        </svg>
        {showInfo && (
          <div style={progressStyles.progressCircularText}>
            {this.formatProgressText()}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render dashboard progress
   */
  private renderDashboardProgress = (): React.ReactNode => {
    const { showInfo = true, size = 'md' } = this.props;
    const { percent } = this.state;
    const styles = this.getCircularProgressStyles();

    return (
      <div style={progressStyles.progressDashboardContainer}>
        <svg
          width={styles.radius * 2}
          height={styles.radius}
          style={progressStyles.progressCircularSvg}
        >
          <path
            d={`M ${styles.strokeWidth} ${styles.radius} A ${styles.normalizedRadius} ${styles.normalizedRadius} 0 0 1 ${styles.radius * 2 - styles.strokeWidth} ${styles.radius}`}
            stroke={styles.trailColor}
            fill="transparent"
            strokeWidth={styles.strokeWidth}
          />
          <path
            d={`M ${styles.strokeWidth} ${styles.radius} A ${styles.normalizedRadius} ${styles.normalizedRadius} 0 0 1 ${styles.radius * 2 - styles.strokeWidth} ${styles.radius}`}
            stroke={styles.strokeColor}
            fill="transparent"
            strokeWidth={styles.strokeWidth}
            strokeDasharray={`${(Math.min(100, Math.max(0, percent)) / 100) * styles.circumference} ${styles.circumference}`}
            style={progressStyles.progressCircularCircle}
          />
        </svg>
        {showInfo && (
          <div style={progressStyles.progressDashboardText}>
            {this.formatProgressText()}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render steps progress
   */
  private renderStepsProgress = (): React.ReactNode => {
    const { stepLabels, showStepLabels = true } = this.props;
    const styles = this.getStepsProgressStyles();

    return (
      <div style={progressStyles.progressStepsContainer}>
        {Array.from({ length: styles.steps }).map((_, index) => {
          const isActive = index === styles.currentStep;
          const isCompleted = index < styles.currentStep;

          return (
            <div key={index} style={progressStyles.progressStep}>
              <div
                style={{
                  ...progressStyles.progressStepCircle,
                  ...(isActive && progressStyles.progressStepCircleActive),
                  ...(isCompleted && progressStyles.progressStepCircleCompleted),
                }}
              >
                {isCompleted ? '✓' : index + 1}
              </div>
              {showStepLabels && stepLabels && stepLabels[index] && (
                <div style={progressStyles.progressStepLabel}>
                  {stepLabels[index]}
                </div>
              )}
              {index < styles.steps - 1 && (
                <div
                  style={{
                    ...progressStyles.progressStepLine,
                    ...(isCompleted && progressStyles.progressStepLineCompleted),
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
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
        <div style={progressStyles.progressIcon}>
          <div style={progressStyles.progressSuccessIcon}>
            {successIcon}
          </div>
        </div>
      );
    }

    if (hasError && errorIcon) {
      return (
        <div style={progressStyles.progressIcon}>
          <div style={progressStyles.progressErrorIcon}>
            {errorIcon}
          </div>
        </div>
      );
    }

    if (isActive && activeIcon) {
      return (
        <div style={progressStyles.progressIcon}>
          <div style={progressStyles.progressActiveIcon}>
            {activeIcon}
          </div>
        </div>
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
      <div style={progressStyles.progressLoading} data-testid={testId}>
        <div style={progressStyles.progressLoadingPlaceholder} />
      </div>
    );
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IProgressRsdState> {
    return {
      hasError: true,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    console.error('Progress component error:', error, errorInfo);
    this.setState({
      hasError: true,
    });
  }

  /**
   * Render error fallback
   */
  protected renderErrorFallback = (): React.ReactNode => {
    const { testId } = this.props;

    return (
      <div
        style={{
          padding: '8px',
          border: '1px solid #dc3545',
          borderRadius: '4px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          fontSize: '12px',
        }}
        data-testid={testId}
      >
        Progress Error
      </div>
    );
  };

  /**
   * Main render method
   */
  protected renderContent(): React.ReactNode {
    const { hasError } = this.state;
    const { 
      className, 
      testId, 
      style,
      type = 'line',
      enableFocusManagement 
    } = this.props;

    if (hasError) {
      return this.renderErrorFallback();
    }

    const { mounted } = this.state;

    if (!mounted) {
      return this.renderLoading();
    }

    const containerStyles = this.getContainerStyles();

    return (
      <div 
        ref={this.progressRef}
        style={{ ...containerStyles, ...style }}
        className={className}
        data-testid={testId}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={this.state.percent}
        aria-label={this.props.label || 'Progress'}
      >
        {this.renderIcons()}
        
        {type === 'line' && this.renderLinearProgress()}
        {type === 'circle' && this.renderCircularProgress()}
        {type === 'dashboard' && this.renderDashboardProgress()}
        {type === 'semicircle' && this.renderDashboardProgress()}
        {type === 'steps' && this.renderStepsProgress()}
        
        {/* Focus Indicator */}
        {enableFocusManagement && this.state.isFocused && (
          <div style={progressStyles.progressFocusIndicator} />
        )}
        
        {/* Accessibility Announcements */}
        <div 
          style={progressStyles.progressSrOnly} 
          role="status" 
          aria-live="polite"
        >
          {this.state.hasError && this.state.errorMessage && `Error: ${this.state.errorMessage}`}
        </div>
      </div>
    );
  }
}

export default Progress;
