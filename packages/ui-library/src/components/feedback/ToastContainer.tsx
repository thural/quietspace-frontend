/**
 * Toast Container Component
 * 
 * Enterprise container component that manages toast state and business logic.
 * Handles toast lifecycle, timing, positioning, and user interactions while
 * keeping the Toast component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Toast, { IToastItem, IToastProps } from './Toast';

/**
 * Toast Container Props Interface
 */
export interface IToastContainerProps extends Omit<IToastProps, 'items' | 'pausedItems' | 'onAddToast' | 'onRemoveToast' | 'onClearToasts' | 'onToastClick' | 'onToastClose' | 'onMouseEnter' | 'onMouseLeave'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Initial toast items */
  items?: IToastItem[];
  /** Add callback */
  onAdd?: (item: IToastItem) => void;
  /** Remove callback */
  onRemove?: (key: string) => void;
  /** Clear callback */
  onClear?: () => void;
  /** Click callback */
  onClick?: (item: IToastItem) => void;
}

/**
 * Toast Container State Interface
 */
export interface IToastContainerState {
  items: IToastItem[];
  pausedItems: Set<string>;
}

/**
 * Toast Container Component
 * 
 * Enterprise container component that manages all toast business logic
 * including state management, timing, user interactions, and lifecycle.
 */
export class ToastContainer extends PureComponent<IToastContainerProps, IToastContainerState> {

  private timeouts: Map<string, NodeJS.Timeout> = new Map();

  static defaultProps: Partial<IToastContainerProps> = {
    items: [],
    position: 'top-right',
    maxCount: 5,
    size: 'md',
    showIcons: true,
    autoDismiss: true,
    defaultDuration: 5000,
    pauseOnHover: true,
    enableSounds: false,
    className: '',
    testId: 'toast',
  };

  constructor(props: IToastContainerProps) {
    super(props);

    this.state = {
      items: props.items || [],
      pausedItems: new Set(),
    };
  }

  /**
   * Component did update lifecycle
   * @param {IToastContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IToastContainerProps): void {
    // Handle new items
    const maxCount = this.props.maxCount || 5;
    const newItems = this.props.items?.filter(item =>
      !prevProps.items?.some(prevItem => prevItem.key === item.key)
    ) || [];

    newItems.forEach(item => {
      this.addToast(item);
    });
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    // Clear all timeouts
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.timeouts.clear();
  }

  /**
   * Add toast item
   */
  private addToast = (item: IToastItem) => {
    const { maxCount, onAdd } = this.props;

    this.setState(prevState => {
      const newItems = [...prevState.items];

      // Remove oldest item if max count exceeded
      const maxCountValue = maxCount || 5;
      if (newItems.length >= maxCountValue) {
        newItems.shift();
      }

      newItems.push(item);

      return { items: newItems };
    }, () => {
      if (onAdd) {
        onAdd(item);
      }

      // Auto-dismiss if enabled
      if (this.props.autoDismiss) {
        this.scheduleDismiss(item);
      }
    });
  };

  /**
   * Remove toast item
   */
  private removeToast = (key: string) => {
    const { onRemove } = this.props;

    this.setState(prevState => ({
      items: prevState.items.filter(item => item.key !== key)
    }), () => {
      // Clear timeout
      if (this.timeouts.has(key)) {
        clearTimeout(this.timeouts.get(key));
        this.timeouts.delete(key);
      }

      if (onRemove) {
        onRemove(key);
      }
    });
  };

  /**
   * Clear all toasts
   */
  private clearToasts = () => {
    const { onClear } = this.props;

    // Clear all timeouts
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.timeouts.clear();

    this.setState({ items: [] }, () => {
      if (onClear) {
        onClear();
      }
    });
  };

  /**
   * Schedule toast dismissal
   */
  private scheduleDismiss = (item: IToastItem) => {
    const duration = item.duration || this.props.defaultDuration || 5000;

    const timeout = setTimeout(() => {
      this.removeToast(item.key);
    }, duration);

    this.timeouts.set(item.key, timeout);
  };

  /**
   * Handle toast click
   */
  private handleToastClick = (item: IToastItem) => {
    const { onClick } = this.props;

    if (onClick) {
      onClick(item);
    }
  };

  /**
   * Handle toast close
   */
  private handleToastClose = (item: IToastItem, event: React.MouseEvent) => {
    event.stopPropagation();
    this.removeToast(item.key);

    if (item.onClose) {
      item.onClose(item);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (item: IToastItem) => {
    if (this.props.pauseOnHover) {
      this.setState(prevState => ({
        pausedItems: new Set([...prevState.pausedItems, item.key])
      }));

      // Pause timeout
      if (this.timeouts.has(item.key)) {
        clearTimeout(this.timeouts.get(item.key));
        this.timeouts.delete(item.key);
      }
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (item: IToastItem) => {
    if (this.props.pauseOnHover) {
      this.setState(prevState => {
        const newPausedItems = new Set(prevState.pausedItems);
        newPausedItems.delete(item.key);
        return { pausedItems: newPausedItems };
      }, () => {
        // Resume timeout if not paused
        if (!this.state.pausedItems.has(item.key) && this.props.autoDismiss) {
          this.scheduleDismiss(item);
        }
      });
    }
  };

  /**
   * Public API methods
   */
  success = (message: string, options?: Partial<IToastItem>) => {
    this.addToast({
      key: Date.now().toString(),
      type: 'success',
      message,
      ...options,
    });
  };

  error = (message: string, options?: Partial<IToastItem>) => {
    this.addToast({
      key: Date.now().toString(),
      type: 'error',
      message,
      duration: 8000, // Longer duration for errors
      ...options,
    });
  };

  warning = (message: string, options?: Partial<IToastItem>) => {
    this.addToast({
      key: Date.now().toString(),
      type: 'warning',
      message,
      ...options,
    });
  };

  info = (message: string, options?: Partial<IToastItem>) => {
    this.addToast({
      key: Date.now().toString(),
      type: 'info',
      message,
      ...options,
    });
  };

  clear = () => {
    this.clearToasts();
  };

  /**
   * Render Toast container
   */
  override render(): ReactNode {
    const { theme, testId, items, ...toastProps } = this.props;
    const { items: stateItems, pausedItems } = this.state;

    if (!theme) {
      throw new Error('ToastContainer component requires a theme prop');
    }

    // Use items from state if not provided in props
    const currentItems = items || stateItems;

    return (
      <Toast
        {...toastProps}
        testId={testId}
        items={currentItems}
        pausedItems={pausedItems}
        onToastClick={this.handleToastClick}
        onToastClose={this.handleToastClose}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
      />
    );
  }
}

export default ToastContainer;
