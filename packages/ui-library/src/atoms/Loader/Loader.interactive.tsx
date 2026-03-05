/**
 * Interactive Loader Component
 * 
 * Revolutionary atomic component with single responsibility for interactive loader display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import * as React from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveLoaderProps } from './interfaces/ILoader.interactive';

/**
 * Interactive Loader Component State
 */
interface IInteractiveLoaderState extends IBaseComponentState {
  /** Whether loader is currently loading */
  loading?: boolean;

  /** Current progress percentage */
  progress?: number;

  /** Whether loader has error */
  hasError?: boolean;

  /** Error object if loader has error */
  error?: Error | null;

  /** Current retry count */
  retryCount?: number;

  /** Whether loader is paused */
  paused?: boolean;

  /** Estimated time remaining */
  timeRemaining?: number;

  /** Auto hide timeout ID */
  autoHideTimeoutId?: number;

  /** Retry timeout ID */
  retryTimeoutId?: number;
}

/**
 * Interactive Loader Component - Single Responsibility: Interactive Loader Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (loading, progress, hasError, error, retryCount, paused, timeRemaining, autoHideTimeoutId, retryTimeoutId)
 * - Has side effects (event handling, progress tracking, retry logic, auto-hide)
 * - Follows proper base class component decision logic
 */
export class InteractiveLoader extends BaseClassComponent<IInteractiveLoaderProps, IInteractiveLoaderState> {
  static displayName = 'InteractiveLoader';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveLoaderState> {
    return {
      loading: this.props.loading !== false,
      progress: this.props.percent || 0,
      hasError: false,
      error: null,
      retryCount: 0,
      paused: this.props.paused || false,
      timeRemaining: this.props.timeRemaining,
      autoHideTimeoutId: undefined,
      retryTimeoutId: undefined,
    };
  }

  /**
   * Handle loading state change
   */
  private handleLoadingChange = (loading: boolean) => {
    const { onLoadingChange, autoHide = false, autoHideDelay = 1000 } = this.props;

    this.clearTimeouts();
    this.safeSetState({ loading });

    onLoadingChange?.(loading);

    if (!loading && autoHide) {
      const timeoutId = window.setTimeout(() => {
        this.safeSetState({ loading: false });
      }, autoHideDelay);

      this.safeSetState({ autoHideTimeoutId: timeoutId });
    }

    if (loading) {
      this.props.onLoadStart?.();
    } else {
      this.props.onLoadComplete?.();
    }
  };

  /**
   * Handle progress change
   */
  private handleProgressChange = (progress: number) => {
    const { onProgressChange, percent } = this.props;
    const clampedProgress = Math.max(0, Math.min(100, progress));

    this.safeSetState({ progress: clampedProgress });
    onProgressChange?.(clampedProgress);

    if (clampedProgress >= 100) {
      this.handleLoadingChange(false);
    }
  };

  /**
   * Handle error
   */
  private handleError = (error: Error) => {
    const { onLoadError, retryable = false, retryDelay = 2000, maxRetries = 3 } = this.props;
    const { retryCount = 0 } = this.state;

    this.safeSetState({ hasError: true, error });

    onLoadError?.(error);

    if (retryable && retryCount < maxRetries) {
      const timeoutId = window.setTimeout(() => {
        this.retry();
      }, retryDelay);

      this.safeSetState({ retryTimeoutId: timeoutId });
    }
  };

  /**
   * Retry loading
   */
  private retry = () => {
    const { retryCount = 0 } = this.state;
    const { maxRetries = 3 } = this.props;

    if (retryCount >= maxRetries) {
      return;
    }

    this.safeSetState({
      hasError: false,
      error: null,
      retryCount: retryCount + 1,
      loading: true
    });

    this.handleLoadingChange(true);
  };

  /**
   * Cancel loading
   */
  private cancel = () => {
    const { cancellable = false } = this.props;

    if (!cancellable) {
      return;
    }

    this.clearTimeouts();
    this.safeSetState({
      loading: false,
      paused: true,
      hasError: false,
      error: null
    });

    this.handleLoadingChange(false);
  };

  /**
   * Pause/Resume loading
   */
  private togglePause = () => {
    const { paused = false } = this.state;

    this.safeSetState({ paused: !paused });
  };

  /**
   * Clear all timeouts
   */
  private clearTimeouts = () => {
    const { autoHideTimeoutId, retryTimeoutId } = this.state;

    if (autoHideTimeoutId) {
      clearTimeout(autoHideTimeoutId);
    }
    if (retryTimeoutId) {
      clearTimeout(retryTimeoutId);
    }

    this.safeSetState({ autoHideTimeoutId: undefined, retryTimeoutId: undefined });
  };

  /**
   * Simulate progress (for demo purposes)
   */
  private simulateProgress = () => {
    const { progress = 0, paused = false } = this.state;

    if (paused || progress >= 100) {
      return;
    }

    const newProgress = progress + Math.random() * 10;
    this.handleProgressChange(newProgress);

    // Continue simulation
    if (newProgress < 100) {
      setTimeout(() => this.simulateProgress(), 500);
    }
  };

  /**
   * Render spinner loader
   */
  private renderSpinner = (): ReactNode => {
    const { loaderSize = 'md', loaderVariant = 'default', speed = 'normal', strokeWidth = 2 } = this.props;

    const spinnerClasses = [
      'loader-spinner',
      `loader-spinner-${loaderSize}`,
      `loader-spinner-${loaderVariant}`,
      `loader-spinner-${speed}`
    ].filter(Boolean).join(' ');

    return (
      <div className={spinnerClasses}>
        <svg
          className="spinner-svg"
          viewBox="0 0 50 50"
          style={{ strokeWidth }}
        >
          <circle
            className="spinner-circle"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth={strokeWidth}
          />
        </svg>
      </div>
    );
  };

  /**
   * Render dots loader
   */
  private renderDots = (): ReactNode => {
    const { loaderSize = 'md', loaderVariant = 'default', speed = 'normal' } = this.props;

    const dotsClasses = [
      'loader-dots',
      `loader-dots-${loaderSize}`,
      `loader-dots-${loaderVariant}`,
      `loader-dots-${speed}`
    ].filter(Boolean).join(' ');

    return (
      <div className={dotsClasses}>
        <div className="dot dot-1" />
        <div className="dot dot-2" />
        <div className="dot dot-3" />
      </div>
    );
  };

  /**
   * Render progress loader
   */
  private renderProgress = (): ReactNode => {
    const {
      loaderSize = 'md',
      loaderVariant = 'default',
      strokeWidth = 2,
      showProgress = false,
      showPercentage = false,
      progressFormat
    } = this.props;

    const { progress = 0 } = this.state;

    const progressClasses = [
      'loader-progress',
      `loader-progress-${loaderSize}`,
      `loader-progress-${loaderVariant}`
    ].filter(Boolean).join(' ');

    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
      <div className={progressClasses}>
        <svg className="progress-svg" viewBox="0 0 50 50">
          <circle
            className="progress-background"
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
          />
          <circle
            className="progress-circle"
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        {(showProgress || showPercentage) && (
          <div className="progress-text">
            {progressFormat ? progressFormat(progress) : (showPercentage ? `${progress}%` : `${progress}`)}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render loader content based on type
   */
  private renderLoaderContent = (): ReactNode => {
    const { loaderType = 'spinner' } = this.props;

    switch (loaderType) {
      case 'spinner':
        return this.renderSpinner();
      case 'dots':
        return this.renderDots();
      case 'progress':
        return this.renderProgress();
      default:
        return this.renderSpinner();
    }
  };

  /**
   * Render retry button
   */
  private renderRetryButton = (): ReactNode => {
    const { showRetry = false, retryText = 'Retry' } = this.props;
    const { hasError = false } = this.state;

    if (!showRetry || !hasError) return null;

    return (
      <button
        className="loader-retry-button"
        onClick={this.retry}
        type="button"
      >
        {retryText}
      </button>
    );
  };

  /**
   * Render cancel button
   */
  private renderCancelButton = (): ReactNode => {
    const { showCancel = false, cancelText = 'Cancel', cancellable = false } = this.props;

    if (!showCancel || !cancellable) return null;

    return (
      <button
        className="loader-cancel-button"
        onClick={this.cancel}
        type="button"
      >
        {cancelText}
      </button>
    );
  };

  /**
   * Render loader actions
   */
  private renderActions = (): ReactNode => {
    const retryButton = this.renderRetryButton();
    const cancelButton = this.renderCancelButton();

    if (!retryButton && !cancelButton) return null;

    return (
      <div className="loader-actions">
        {retryButton}
        {cancelButton}
      </div>
    );
  };

  /**
   * Render interactive loader content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      loaderType = 'spinner',
      loaderSize = 'md',
      loaderVariant = 'default',
      speed = 'normal',
      spinning = true,
      fullscreen = false,
      inline = false,
      background = false,
      backgroundColor,
      color,
      className,
      testId,
      style,
      tip,
      indicator
    } = this.props;

    const {
      loading = true,
      hasError = false,
      paused = false,
      progress = 0
    } = this.state;

    // Build loader classes based on props
    const loaderClasses = [
      'loader',
      `loader-${loaderType}`,
      `loader-${loaderSize}`,
      `loader-${loaderVariant}`,
      `loader-${speed}`,
      spinning && 'loader-spinning',
      fullscreen && 'loader-fullscreen',
      inline && 'loader-inline',
      background && 'loader-background',
      hasError && 'loader-error',
      paused && 'loader-paused',
      !loading && 'loader-hidden',
      className
    ].filter(Boolean).join(' ');

    // Loader container styles
    const containerStyle: React.CSSProperties = {
      ...style,
      ...(backgroundColor && { backgroundColor }),
      ...(color && { color })
    };

    if (!loading && !hasError) {
      return null;
    }

    return (
      <div
        data-testid={testId || 'interactive-loader'}
        className={loaderClasses}
        style={containerStyle}
        role="status"
        aria-label={hasError ? 'Loading error' : 'Loading'}
        {...this.getAriaProps()}
      >
        <div className="loader-content">
          {this.renderLoaderContent()}
          {tip && (
            <div className="loader-tip">
              {tip}
            </div>
          )}
          {indicator && (
            <div className="loader-indicator">
              {indicator}
            </div>
          )}
          {this.renderActions()}
        </div>
      </div>
    );
  }

  /**
   * Cleanup timeouts on unmount
   */
  componentWillUnmount() {
    this.clearTimeouts();
    super.componentWillUnmount();
  }

  /**
   * Start progress simulation on mount if controlled
   */
  componentDidMount() {
    const { controlled = false } = this.props;

    if (!controlled) {
      // Simulate progress for demo purposes
      setTimeout(() => this.simulateProgress(), 100);
    }

    super.componentDidMount();
  }
}

export default InteractiveLoader;
