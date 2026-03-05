/**
 * Interactive Skeleton Component
 * 
 * Revolutionary atomic component with single responsibility for interactive skeleton display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { CSSProperties, ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveSkeletonProps } from './interfaces/ISkeleton.interactive';

/**
 * Interactive Skeleton Component State
 */
interface IInteractiveSkeletonState extends IBaseComponentState {
  /** Whether skeleton is currently loading */
  loading?: boolean;

  /** Current loading state */
  loadingState?: 'loading' | 'ready' | 'error' | 'success';

  /** Whether skeleton has error */
  hasError?: boolean;

  /** Error object if skeleton has error */
  error?: Error | null;

  /** Current retry count */
  retryCount?: number;

  /** Whether skeleton is paused */
  paused?: boolean;

  /** Current progress percentage */
  progress?: number;

  /** Estimated time remaining */
  timeRemaining?: number;

  /** Auto hide timeout ID */
  autoHideTimeoutId?: number;

  /** Retry timeout ID */
  retryTimeoutId?: number;

  /** Progress timeout ID */
  progressTimeoutId?: number;
}

/**
 * Interactive Skeleton Component - Single Responsibility: Interactive Skeleton Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (loading, loadingState, hasError, error, retryCount, paused, progress, timeRemaining, autoHideTimeoutId, retryTimeoutId, progressTimeoutId)
 * - Has side effects (event handling, loading simulation, retry logic, progress tracking)
 * - Follows proper base class component decision logic
 */
export class InteractiveSkeleton extends BaseClassComponent<IInteractiveSkeletonProps, IInteractiveSkeletonState> {
  static displayName = 'InteractiveSkeleton';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveSkeletonState> {
    return {
      loading: this.props.loading !== false,
      loadingState: 'loading',
      hasError: false,
      error: null,
      retryCount: 0,
      paused: this.props.paused || false,
      progress: this.props.progress || 0,
      timeRemaining: this.props.timeRemaining,
      autoHideTimeoutId: undefined,
      retryTimeoutId: undefined,
      progressTimeoutId: undefined,
    };
  }

  /**
   * Handle loading state change
   */
  private handleLoadingChange = (loading: boolean) => {
    const { onLoadingChange, autoHide = false, autoHideDelay = 1000 } = this.props;

    this.clearTimeouts();
    this.safeSetState({ loading, loadingState: loading ? 'loading' : 'ready' });

    onLoadingChange?.(loading);

    if (!loading && autoHide) {
      const timeoutId = window.setTimeout(() => {
        this.safeSetState({ loading: false });
      }, autoHideDelay);

      this.safeSetState({ autoHideTimeoutId: timeoutId });
    }

    if (loading) {
      this.props.onLoadStart?.();
      this.simulateProgress();
    } else {
      this.props.onLoadComplete?.();
    }
  };

  /**
   * Simulate progress
   */
  private simulateProgress = () => {
    const { showProgress = false, animationDuration = 2000 } = this.props;
    const { progress = 0, paused = false } = this.state;

    if (!showProgress || paused || progress >= 100) {
      return;
    }

    const newProgress = Math.min(progress + Math.random() * 10, 100);
    this.safeSetState({ progress: newProgress });

    // Continue simulation
    if (newProgress < 100) {
      const timeoutId = window.setTimeout(() => this.simulateProgress(), 200);
      this.safeSetState({ progressTimeoutId: timeoutId });
    } else {
      this.handleLoadingChange(false);
    }
  };

  /**
   * Handle error
   */
  private handleError = (error: Error) => {
    const { onLoadError, retryable = false, retryDelay = 2000, maxRetries = 3 } = this.props;
    const { retryCount = 0 } = this.state;

    this.safeSetState({
      hasError: true,
      error,
      loadingState: 'error',
      loading: false
    });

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
      loading: true,
      loadingState: 'loading'
    });

    this.handleLoadingChange(true);
    this.props.onRetry?.();
  };

  /**
   * Refresh loading
   */
  private refresh = () => {
    const { refreshable = false } = this.props;

    if (!refreshable) return;

    this.clearTimeouts();
    this.safeSetState({
      hasError: false,
      error: null,
      retryCount: 0,
      loading: true,
      loadingState: 'loading'
    });

    this.handleLoadingChange(true);
    this.props.onRefresh?.();
  };

  /**
   * Cancel loading
   */
  private cancel = () => {
    const { cancellable = false } = this.props;

    if (!cancellable) return;

    this.clearTimeouts();
    this.safeSetState({
      loading: false,
      paused: true,
      hasError: false,
      error: null,
      loadingState: 'ready'
    });

    this.handleLoadingChange(false);
  };

  /**
   * Pause/Resume loading
   */
  private togglePause = () => {
    const { paused = false } = this.state;
    const { pausable = false, resumable = false } = this.props;

    if (!pausable && !resumable) return;

    this.safeSetState({ paused: !paused });
  };

  /**
   * Clear all timeouts
   */
  private clearTimeouts = () => {
    const { autoHideTimeoutId, retryTimeoutId, progressTimeoutId } = this.state;

    if (autoHideTimeoutId) {
      clearTimeout(autoHideTimeoutId);
    }
    if (retryTimeoutId) {
      clearTimeout(retryTimeoutId);
    }
    if (progressTimeoutId) {
      clearTimeout(progressTimeoutId);
    }

    this.safeSetState({
      autoHideTimeoutId: undefined,
      retryTimeoutId: undefined,
      progressTimeoutId: undefined
    });
  };

  /**
   * Render text skeleton
   */
  private renderTextSkeleton = (): ReactNode => {
    const {
      rows = 1,
      width,
      height,
      size = 'md',
      variant = 'default',
      animation = 'pulse',
      borderRadius
    } = this.props;

    const textClasses = [
      'skeleton-text',
      `skeleton-text-${size}`,
      `skeleton-text-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const textStyle: CSSProperties = {
      width: width || '100%',
      height: height || '1em',
      borderRadius: borderRadius || '4px',
    };

    return (
      <div className={textClasses} style={textStyle}>
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="skeleton-text-line" />
        ))}
      </div>
    );
  };

  /**
   * Render paragraph skeleton
   */
  private renderParagraphSkeleton = (): ReactNode => {
    const {
      paragraphLines = 3,
      size = 'md',
      variant = 'default',
      animation = 'pulse',
      title = true,
      titleWidth = '40%'
    } = this.props;

    const paragraphClasses = [
      'skeleton-paragraph',
      `skeleton-paragraph-${size}`,
      `skeleton-paragraph-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    return (
      <div className={paragraphClasses}>
        {title && (
          <div
            className="skeleton-paragraph-title"
            style={{ width: titleWidth }}
          />
        )}
        {Array.from({ length: paragraphLines }, (_, index) => (
          <div
            key={index}
            className="skeleton-paragraph-line"
            style={{ width: index === paragraphLines - 1 ? '60%' : '100%' }}
          />
        ))}
      </div>
    );
  };

  /**
   * Render avatar skeleton
   */
  private renderAvatarSkeleton = (): ReactNode => {
    const {
      avatarSize = 40,
      avatarShape = 'circle',
      variant = 'default',
      animation = 'pulse'
    } = this.props;

    const avatarClasses = [
      'skeleton-avatar',
      `skeleton-avatar-${avatarShape}`,
      `skeleton-avatar-${variant}`,
      `skeleton-animation-${animation}`
    ].filter(Boolean).join(' ');

    const avatarStyle: CSSProperties = {
      width: avatarSize,
      height: avatarSize,
      borderRadius: avatarShape === 'circle' ? '50%' : '4px',
    };

    return <div className={avatarClasses} style={avatarStyle} />;
  };

  /**
   * Render skeleton content based on shape
   */
  private renderSkeletonContent = (): ReactNode => {
    const {
      shape = 'text',
      paragraph = false,
      avatar = false
    } = this.props;

    switch (shape) {
      case 'text':
        return paragraph ? this.renderParagraphSkeleton() : this.renderTextSkeleton();
      case 'avatar':
        return this.renderAvatarSkeleton();
      default:
        return this.renderTextSkeleton();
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
        className="skeleton-retry-button"
        onClick={this.retry}
        type="button"
      >
        {retryText}
      </button>
    );
  };

  /**
   * Render refresh button
   */
  private renderRefreshButton = (): ReactNode => {
    const { showRefresh = false, refreshText = 'Refresh', refreshable = false } = this.props;

    if (!showRefresh || !refreshable) return null;

    return (
      <button
        className="skeleton-refresh-button"
        onClick={this.refresh}
        type="button"
      >
        {refreshText}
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
        className="skeleton-cancel-button"
        onClick={this.cancel}
        type="button"
      >
        {cancelText}
      </button>
    );
  };

  /**
   * Render skeleton actions
   */
  private renderActions = (): ReactNode => {
    const retryButton = this.renderRetryButton();
    const refreshButton = this.renderRefreshButton();
    const cancelButton = this.renderCancelButton();

    if (!retryButton && !refreshButton && !cancelButton) return null;

    return (
      <div className="skeleton-actions">
        {retryButton}
        {refreshButton}
        {cancelButton}
      </div>
    );
  };

  /**
   * Render progress indicator
   */
  private renderProgress = (): ReactNode => {
    const { showProgress = false } = this.props;
    const { progress = 0 } = this.state;

    if (!showProgress) return null;

    return (
      <div className="skeleton-progress">
        <div className="skeleton-progress-bar">
          <div
            className="skeleton-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        {this.props.showPercentage && (
          <div className="skeleton-progress-text">{progress}%</div>
        )}
      </div>
    );
  };

  /**
   * Render status text
   */
  private renderStatusText = (): ReactNode => {
    const {
      showLoadingText = false,
      loadingText = 'Loading...',
      showErrorText = false,
      errorText = 'Failed to load',
      showSuccessText = false,
      successText = 'Loaded successfully'
    } = this.props;

    const { loadingState = 'loading', error } = this.state;

    switch (loadingState) {
      case 'loading':
        return showLoadingText ? <div className="skeleton-status-text">{loadingText}</div> : null;
      case 'error':
        return showErrorText ? <div className="skeleton-status-text error">{errorText}</div> : null;
      case 'success':
        return showSuccessText ? <div className="skeleton-status-text success">{successText}</div> : null;
      default:
        return null;
    }
  };

  /**
   * Render interactive skeleton content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      loading = true,
      shape = 'text',
      size = 'md',
      variant = 'default',
      animation = 'pulse',
      active = true,
      centered = false,
      inline = false,
      className,
      testId,
      style,
      backgroundColor,
      highlightColor,
      interactive = false,
      hoverable = false,
      clickable = false,
      focusable = false
    } = this.props;

    const {
      loadingState = 'loading',
      hasError = false,
      paused = false
    } = this.state;

    // Build skeleton classes based on props
    const skeletonClasses = [
      'skeleton',
      `skeleton-${shape}`,
      `skeleton-${size}`,
      `skeleton-${variant}`,
      `skeleton-animation-${animation}`,
      `skeleton-${loadingState}`,
      active && 'skeleton-active',
      centered && 'skeleton-centered',
      inline && 'skeleton-inline',
      interactive && 'skeleton-interactive',
      hoverable && 'skeleton-hoverable',
      clickable && 'skeleton-clickable',
      focusable && 'skeleton-focusable',
      hasError && 'skeleton-error',
      paused && 'skeleton-paused',
      !loading && 'skeleton-hidden',
      className
    ].filter(Boolean).join(' ');

    // Skeleton container styles
    const containerStyle: CSSProperties = {
      ...style,
      ...(backgroundColor && { backgroundColor }),
      ...(highlightColor && { ['--skeleton-highlight']: highlightColor })
    };

    if (!loading && !hasError) {
      return null;
    }

    return (
      <div
        data-testid={testId || 'interactive-skeleton'}
        className={skeletonClasses}
        style={containerStyle}
        role="status"
        aria-label={hasError ? 'Loading error' : 'Loading content'}
        {...this.getAriaProps()}
      >
        <div className="skeleton-content">
          {this.renderSkeletonContent()}
        </div>
        {this.renderProgress()}
        {this.renderStatusText()}
        {this.renderActions()}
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
   * Start loading simulation on mount if controlled
   */
  componentDidMount() {
    const { controlled = false } = this.props;

    if (!controlled) {
      // Simulate loading for demo purposes
      setTimeout(() => this.handleLoadingChange(true), 100);
    }

    super.componentDidMount();
  }
}

export default InteractiveSkeleton;
