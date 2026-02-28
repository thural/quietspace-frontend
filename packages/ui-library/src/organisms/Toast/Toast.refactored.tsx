/**
 * Toast Organism - Enterprise Toast Notification System
 * 
 * Refactored from Toast.unified.tsx to use molecular composition with ToastContainer molecule
 * and ToastItem atoms. Provides comprehensive toast notification functionality with:
 * 
 * - Multiple toast types (success, error, warning, info)
 * - Flexible positioning (6 positions)
 * - Queue management with max toast limits
 * - Auto-dismissal with progress bars
 * - Manual close controls
 * - Animation and transitions
 * - Accessibility compliance
 * - Theme integration
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getShadow } from '../../utils/utils';
import ToastContainer from '../../molecules/toast/ToastContainer';
import type { IToastContainerProps } from '../../molecules/toast/ToastContainer';

import type { IToastProps, IToastState, IToastItem, ToastType, ToastPosition } from './interfaces/IToast';

/**
 * Toast Organism - Enterprise toast notification system using molecular composition
 */
class Toast extends PureComponent<IToastProps, IToastState> {
  private toastTimers: Map<string, NodeJS.Timeout> = new Map();

  constructor(props: IToastProps) {
    super(props);
    this.state = {
      toastQueue: [],
      nextKey: 1
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    // Initialize with provided toasts
    if (this.props.toasts) {
      this.initializeToasts(this.props.toasts);
    }
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: IToastProps): void {
    const { toasts } = this.props;
    const { toasts: prevToasts } = prevProps;

    if (toasts !== prevToasts) {
      if (toasts) {
        this.initializeToasts(toasts);
      } else {
        this.clearAllToasts();
      }
    }
  }

  /**
   * Component will unmount
   */
  componentWillUnmount(): void {
    this.clearAllTimers();
  }

  /**
   * Initialize toasts from props
   */
  private initializeToasts = (toasts: IToastItem[]): void => {
    this.clearAllTimers();
    const initializedToasts = toasts.map((toast, index) => ({
      ...toast,
      key: toast.key || `toast-${this.state.nextKey + index}`,
      createdAt: toast.createdAt || Date.now()
    }));

    this.setState({
      toastQueue: initializedToasts,
      nextKey: this.state.nextKey + toasts.length
    });

    // Start timers for auto-dismissal
    initializedToasts.forEach(toast => {
      if (toast.duration !== 0) {
        this.startToastTimer(toast);
      }
    });
  };

  /**
   * Start timer for toast auto-dismissal
   */
  private startToastTimer = (toast: IToastItem): void => {
    const duration = toast.duration ?? this.props.defaultDuration ?? 5000;

    if (duration > 0 && !toast.paused) {
      const timer = setTimeout(() => {
        this.removeToast(toast.key);
      }, duration);

      this.toastTimers.set(toast.key, timer);
    }
  };

  /**
   * Clear timer for specific toast
   */
  private clearToastTimer = (key: string): void => {
    const timer = this.toastTimers.get(key);
    if (timer) {
      clearTimeout(timer);
      this.toastTimers.delete(key);
    }
  };

  /**
   * Clear all timers
   */
  private clearAllTimers = (): void => {
    this.toastTimers.forEach(timer => clearTimeout(timer));
    this.toastTimers.clear();
  };

  /**
   * Add new toast
   */
  private addToast = (toastData: Omit<IToastItem, 'key' | 'createdAt'>): string => {
    const key = `toast-${this.state.nextKey}`;
    const newToast: IToastItem = {
      ...toastData,
      key,
      createdAt: Date.now()
    };

    this.setState(prevState => ({
      toastQueue: [...prevState.toastQueue, newToast],
      nextKey: prevState.nextKey + 1
    }));

    // Start timer for auto-dismissal
    if (newToast.duration !== 0) {
      this.startToastTimer(newToast);
    }

    this.props.onAdd?.(toastData);
    return key;
  };

  /**
   * Remove toast
   */
  private removeToast = (key: string): void => {
    this.clearToastTimer(key);

    this.setState(prevState => ({
      toastQueue: prevState.toastQueue.filter(toast => toast.key !== key)
    }));

    this.props.onRemove?.(key);
  };

  /**
   * Clear all toasts
   */
  private clearAllToasts = (): void => {
    this.clearAllTimers();
    this.setState({ toastQueue: [] });
    this.props.onClearAll?.();
  };

  /**
   * Handle toast pause (hover)
   */
  private handleToastPause = (key: string): void => {
    this.clearToastTimer(key);

    this.setState(prevState => ({
      toastQueue: prevState.toastQueue.map(toast =>
        toast.key === key ? { ...toast, paused: true } : toast
      )
    }));
  };

  /**
   * Handle toast resume (leave hover)
   */
  private handleToastResume = (key: string): void => {
    this.setState(prevState => {
      const updatedQueue = prevState.toastQueue.map(toast =>
        toast.key === key ? { ...toast, paused: false } : toast
      );

      // Restart timer for resumed toast
      const toast = updatedQueue.find(t => t.key === key);
      if (toast && toast.duration !== 0) {
        this.startToastTimer(toast);
      }

      return { toastQueue: updatedQueue };
    });
  };

  /**
   * Get display toasts (respect maxToasts limit)
   */
  private getDisplayToasts = (): IToastItem[] => {
    const { maxToasts } = this.props;
    const { toastQueue } = this.state;

    if (!maxToasts || maxToasts >= toastQueue.length) {
      return toastQueue;
    }

    // Return most recent toasts
    return toastQueue.slice(-maxToasts);
  };

  /**
   * Convenience methods for different toast types
   */
  public success = (message: string, options?: Partial<Omit<IToastItem, 'key' | 'type' | 'message' | 'createdAt'>>): string => {
    return this.addToast({ type: 'success', message, ...options });
  };

  public error = (message: string, options?: Partial<Omit<IToastItem, 'key' | 'type' | 'message' | 'createdAt'>>): string => {
    return this.addToast({ type: 'error', message, ...options });
  };

  public warning = (message: string, options?: Partial<Omit<IToastItem, 'key' | 'type' | 'message' | 'createdAt'>>): string => {
    return this.addToast({ type: 'warning', message, ...options });
  };

  public info = (message: string, options?: Partial<Omit<IToastItem, 'key' | 'type' | 'message' | 'createdAt'>>): string => {
    return this.addToast({ type: 'info', message, ...options });
  };

  /**
   * Render component
   */
  render(): ReactNode {
    const {
      position = 'top-right',
      maxToasts = 5,
      showCloseButton = true,
      showProgress = true,
      defaultDuration = 5000,
      spacing = 'md',
      zIndex = 1000,
      pauseOnHover = true,
      className,
      theme,
      testId
    } = this.props;

    const displayToasts = this.getDisplayToasts();

    // Don't render if no toasts
    if (displayToasts.length === 0) return null;

    return (
      <ToastContainer
        toasts={displayToasts}
        position={position}
        maxToasts={maxToasts}
        showCloseButton={showCloseButton}
        showProgress={showProgress}
        defaultDuration={defaultDuration}
        spacing={spacing}
        zIndex={zIndex}
        pauseOnHover={pauseOnHover}
        className={className}
        theme={theme || undefined}
        onClose={(toast: IToastItem) => this.removeToast(toast.key)}
        onPause={this.handleToastPause}
        onResume={this.handleToastResume}
        testId={testId}
      />
    );
  }
}

export default Toast;
