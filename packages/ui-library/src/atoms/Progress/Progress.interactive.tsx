/**
 * Interactive Progress Component
 * 
 * Revolutionary atomic component with single responsibility for interactive progress display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveProgressProps } from './interfaces/IProgress.interactive';

/**
 * Interactive Progress Component State
 */
interface IInteractiveProgressState extends IBaseComponentState {
  /** Current progress percentage */
  percent?: number;

  /** Whether progress is active/running */
  active?: boolean;

  /** Whether progress is paused */
  paused?: boolean;

  /** Whether progress is completed */
  completed?: boolean;

  /** Whether progress has error */
  hasError?: boolean;

  /** Error object if progress has error */
  error?: Error | null;

  /** Animation frame ID */
  animationFrameId?: number;

  /** Start timestamp */
  startTime?: number;

  /** Paused timestamp */
  pausedTime?: number;

  /** Total paused duration */
  pausedDuration?: number;

  /** Whether progress is being dragged */
  dragging?: boolean;

  /** Drag start percentage */
  dragStartPercent?: number;
}

/**
 * Interactive Progress Component - Single Responsibility: Interactive Progress Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (percent, active, paused, completed, hasError, error, animationFrameId, startTime, pausedTime, pausedDuration, dragging, dragStartPercent)
 * - Has side effects (event handling, progress animation, drag handling, keyboard control)
 * - Follows proper base class component decision logic
 */
export class InteractiveProgress extends BaseClassComponent<IInteractiveProgressProps, IInteractiveProgressState> {
  static displayName = 'InteractiveProgress';

  private progressRef = React.createRef<HTMLDivElement>();

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveProgressState> {
    return {
      percent: this.props.percent || 0,
      active: false,
      paused: false,
      completed: false,
      hasError: false,
      error: null,
      animationFrameId: undefined,
      startTime: undefined,
      pausedTime: undefined,
      pausedDuration: 0,
      dragging: false,
      dragStartPercent: undefined,
    };
  }

  /**
   * Start progress animation
   */
  private startProgress = () => {
    const { autoStart = true, autoStartDelay = 0, onStart } = this.props;

    if (!autoStart) return;

    const startAnimation = () => {
      this.safeSetState({
        active: true,
        paused: false,
        completed: false,
        hasError: false,
        error: null,
        startTime: Date.now(),
        pausedDuration: 0
      });
      onStart?.();
      this.animateProgress();
    };

    if (autoStartDelay > 0) {
      setTimeout(startAnimation, autoStartDelay);
    } else {
      startAnimation();
    }
  };

  /**
   * Animate progress
   */
  private animateProgress = () => {
    const { animationDuration = 2000, animationEasing = 'ease-out' } = this.props;
    const { startTime, pausedDuration = 0 } = this.state;

    if (!startTime) return;

    const elapsed = Date.now() - startTime - pausedDuration;
    const progress = Math.min(elapsed / animationDuration * 100, 100);

    this.safeSetState({ percent: progress });
    this.props.onProgressChange?.(progress);

    if (progress >= 100) {
      this.completeProgress();
    } else {
      const animationFrameId = requestAnimationFrame(() => this.animateProgress());
      this.safeSetState({ animationFrameId });
    }
  };

  /**
   * Complete progress
   */
  private completeProgress = () => {
    const { onComplete, autoHide = false } = this.props;

    this.clearAnimation();
    this.safeSetState({
      percent: 100,
      active: false,
      completed: true
    });

    onComplete?.();

    if (autoHide) {
      setTimeout(() => {
        this.safeSetState({ percent: 0 });
      }, 1000);
    }
  };

  /**
   * Pause progress
   */
  private pauseProgress = () => {
    const { onPause, pausable = false } = this.props;

    if (!pausable) return;

    this.clearAnimation();
    this.safeSetState({
      paused: true,
      pausedTime: Date.now()
    });
    onPause?.();
  };

  /**
   * Resume progress
   */
  private resumeProgress = () => {
    const { onResume, resumable = false } = this.props;

    if (!resumable) return;

    const { pausedTime, pausedDuration = 0 } = this.state;

    this.safeSetState({
      paused: false,
      pausedDuration: pausedDuration + (Date.now() - (pausedTime || 0))
    });
    onResume?.();
    this.animateProgress();
  };

  /**
   * Reset progress
   */
  private resetProgress = () => {
    const { onReset, resettable = false } = this.props;

    if (!resettable) return;

    this.clearAnimation();
    this.safeSetState({
      percent: 0,
      active: false,
      paused: false,
      completed: false,
      hasError: false,
      error: null,
      startTime: undefined,
      pausedDuration: 0
    });
    onReset?.();
  };

  /**
   * Cancel progress
   */
  private cancelProgress = () => {
    const { cancellable = false } = this.props;

    if (!cancellable) return;

    this.clearAnimation();
    this.safeSetState({
      active: false,
      paused: false
    });
  };

  /**
   * Clear animation
   */
  private clearAnimation = () => {
    const { animationFrameId } = this.state;

    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      this.safeSetState({ animationFrameId: undefined });
    }
  };

  /**
   * Handle progress click
   */
  private handleProgressClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const { draggable = false, dragStep = 1, onDragChange } = this.props;

    if (!draggable) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const percent = Math.round(((event.clientX - rect.left) / rect.width) * 100);
    const snappedPercent = Math.round(percent / dragStep) * dragStep;

    this.safeSetState({ percent: snappedPercent });
    onDragChange?.(snappedPercent);
  };

  /**
   * Handle drag start
   */
  private handleDragStart = (event: React.MouseEvent<HTMLDivElement>) => {
    const { draggable = false, onDragStart } = this.props;

    if (!draggable) return;

    event.preventDefault();
    this.safeSetState({
      dragging: true,
      dragStartPercent: this.state.percent
    });
    onDragStart?.(this.state.percent || 0);
  };

  /**
   * Handle drag move
   */
  private handleDragMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { dragging = false } = this.state;

    if (!dragging) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const percent = Math.round(((event.clientX - rect.left) / rect.width) * 100);

    this.safeSetState({ percent });
    this.props.onDragChange?.(percent);
  };

  /**
   * Handle drag end
   */
  private handleDragEnd = (event: React.MouseEvent<HTMLDivElement>) => {
    const { dragging = false } = this.state;

    if (!dragging) return;

    this.safeSetState({ dragging: false });
    this.props.onDragEnd?.(this.state.percent || 0);
  };

  /**
   * Handle keyboard control
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { keyboardControllable = false, keyboardStep = 5 } = this.props;

    if (!keyboardControllable) return;

    let newPercent = this.state.percent || 0;

    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        newPercent = Math.max(0, newPercent - keyboardStep);
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        newPercent = Math.min(100, newPercent + keyboardStep);
        break;
      case 'Home':
        newPercent = 0;
        break;
      case 'End':
        newPercent = 100;
        break;
      default:
        return;
    }

    event.preventDefault();
    this.safeSetState({ percent: newPercent });
    this.props.onDragChange?.(newPercent);
  };

  /**
   * Render pause button
   */
  private renderPauseButton = (): ReactNode => {
    const { showPause = false, pauseText = 'Pause', pausable = false } = this.props;
    const { paused = false } = this.state;

    if (!showPause || !pausable) return null;

    return (
      <button
        className="progress-pause-button"
        onClick={paused ? this.resumeProgress : this.pauseProgress}
        type="button"
      >
        {paused ? (this.props.resumeText || 'Resume') : pauseText}
      </button>
    );
  };

  /**
   * Render reset button
   */
  private renderResetButton = (): ReactNode => {
    const { showReset = false, resetText = 'Reset', resettable = false } = this.props;

    if (!showReset || !resettable) return null;

    return (
      <button
        className="progress-reset-button"
        onClick={this.resetProgress}
        type="button"
      >
        {resetText}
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
        className="progress-cancel-button"
        onClick={this.cancelProgress}
        type="button"
      >
        {cancelText}
      </button>
    );
  };

  /**
   * Render progress actions
   */
  private renderActions = (): ReactNode => {
    const pauseButton = this.renderPauseButton();
    const resetButton = this.renderResetButton();
    const cancelButton = this.renderCancelButton();

    if (!pauseButton && !resetButton && !cancelButton) return null;

    return (
      <div className="progress-actions">
        {pauseButton}
        {resetButton}
        {cancelButton}
      </div>
    );
  };

  /**
   * Render line progress
   */
  private renderLineProgress = (): ReactNode => {
    const {
      strokeWidth = 8,
      trailColor,
      strokeColor,
      showInfo = true,
      showPercent = true,
      format,
      status = 'normal',
      shape = 'round',
      striped = false,
      stripedAnimated = false,
      indeterminate = false,
      successIcon,
      errorIcon,
      activeIcon,
      width,
      height,
      variant = 'default',
      size = 'md'
    } = this.props;

    const { percent = 0 } = this.state;

    const progressClasses = [
      'progress-line',
      `progress-line-${variant}`,
      `progress-line-${size}`,
      `progress-line-${status}`,
      `progress-line-${shape}`,
      striped && 'progress-striped',
      stripedAnimated && 'progress-striped-animated',
      indeterminate && 'progress-indeterminate'
    ].filter(Boolean).join(' ');

    const progressStyle: React.CSSProperties = {
      width: width || '100%',
      height: height || strokeWidth,
      backgroundColor: trailColor,
    };

    const fillStyle: React.CSSProperties = {
      width: indeterminate ? '100%' : `${percent}%`,
      backgroundColor: Array.isArray(strokeColor) ? strokeColor[0] : strokeColor,
    };

    const renderProgressInfo = () => {
      if (!showInfo) return null;

      let infoContent: ReactNode = null;

      if (format) {
        infoContent = format(percent);
      } else if (showPercent) {
        infoContent = `${percent}%`;
      } else {
        infoContent = percent;
      }

      // Add status icons
      if (status === 'success' && successIcon) {
        infoContent = (
          <span className="progress-info">
            {infoContent}
            {successIcon}
          </span>
        );
      } else if (status === 'exception' && errorIcon) {
        infoContent = (
          <span className="progress-info">
            {infoContent}
            {errorIcon}
          </span>
        );
      } else if (status === 'active' && activeIcon) {
        infoContent = (
          <span className="progress-info">
            {infoContent}
            {activeIcon}
          </span>
        );
      }

      return <div className="progress-info">{infoContent}</div>;
    };

    return (
      <div className={progressClasses}>
        <div className="progress-outer" style={progressStyle}>
          <div className="progress-inner" style={fillStyle} />
        </div>
        {renderProgressInfo()}
      </div>
    );
  };

  /**
   * Render interactive progress content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      type = 'line',
      size = 'md',
      variant = 'default',
      status = 'normal',
      direction = 'horizontal',
      align = 'start',
      reverse = false,
      draggable = false,
      className,
      testId,
      style,
      label,
      showLabel = false,
      description,
      showDescription = false,
      showTooltip = false,
      progressTooltip,
      tooltipPosition = 'top'
    } = this.props;

    const { percent = 0 } = this.state;

    // Build progress classes based on props
    const progressClasses = [
      'progress',
      `progress-${type}`,
      `progress-${size}`,
      `progress-${variant}`,
      `progress-${status}`,
      `progress-${direction}`,
      `progress-align-${align}`,
      reverse && 'progress-reverse',
      draggable && 'progress-draggable',
      className
    ].filter(Boolean).join(' ');

    // Progress container styles
    const containerStyle: React.CSSProperties = {
      ...style,
    };

    // Event handlers
    const eventHandlers: React.HTMLAttributes<HTMLDivElement> = {};

    if (draggable) {
      eventHandlers.onClick = this.handleProgressClick;
      eventHandlers.onMouseDown = this.handleDragStart;
      eventHandlers.onMouseMove = this.handleDragMove;
      eventHandlers.onMouseUp = this.handleDragEnd;
      eventHandlers.onKeyDown = this.handleKeyDown;
    }

    return (
      <div
        data-testid={testId || 'interactive-progress'}
        className={progressClasses}
        style={containerStyle}
        ref={this.progressRef}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        {...eventHandlers}
        {...this.getAriaProps()}
      >
        {showLabel && label && (
          <div className="progress-label">
            {label}
          </div>
        )}
        <div className="progress-content">
          {this.renderLineProgress()}
        </div>
        {showDescription && description && (
          <div className="progress-description">
            {description}
          </div>
        )}
        {this.renderActions()}
      </div>
    );
  }

  /**
   * Cleanup animation on unmount
   */
  componentWillUnmount() {
    this.clearAnimation();
    super.componentWillUnmount();
  }

  /**
   * Start progress on mount if auto-start is enabled
   */
  componentDidMount() {
    this.startProgress();
    super.componentDidMount();
  }
}

export default InteractiveProgress;
