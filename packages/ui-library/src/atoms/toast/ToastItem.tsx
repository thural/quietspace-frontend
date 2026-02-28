/**
 * Toast Item Atom - Individual toast notification
 * 
 * Basic toast notification component that displays a single toast message.
 * Can be used independently or as part of larger toast molecules.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Toast type options
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Toast position options
 */
export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * Toast item props interface
 */
export interface IToastItemProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Toast unique key */
  key: string;

  /** Toast type */
  type: ToastType;

  /** Toast title */
  title?: string;

  /** Toast message */
  message: string;

  /** Toast duration in milliseconds */
  duration?: number;

  /** Show close button */
  closable?: boolean;

  /** Show progress bar */
  showProgress?: boolean;

  /** Toast icon */
  icon?: ReactNode;

  /** Custom render function */
  render?: (item: IToastItemProps) => ReactNode;

  /** Click handler */
  onClick?: (item: IToastItemProps) => void;

  /** Close handler */
  onClose?: (item: IToastItemProps) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Toast Item Component - Pure atom for individual toast notifications
 */
class ToastItem extends PureComponent<IToastItemProps, { isClosing: boolean; progress: number }> {
  private timerRef: NodeJS.Timeout | null = null;
  private progressTimerRef: NodeJS.Timeout | null = null;

  constructor(props: IToastItemProps) {
    super(props);
    this.state = {
      isClosing: false,
      progress: 0
    };
  }

  componentDidMount() {
    const { duration = 5000, showProgress = false } = this.props;

    if (duration > 0) {
      this.timerRef = setTimeout(() => {
        this.handleClose();
      }, duration);

      if (showProgress) {
        this.startProgressAnimation(duration);
      }
    }
  }

  componentWillUnmount() {
    if (this.timerRef) {
      clearTimeout(this.timerRef);
    }
    if (this.progressTimerRef) {
      clearInterval(this.progressTimerRef);
    }
  }

  /**
   * Start progress animation
   */
  private startProgressAnimation = (duration: number) => {
    const interval = 50; // Update every 50ms
    const increment = (interval / duration) * 100;

    this.progressTimerRef = setInterval(() => {
      this.setState(prevState => {
        const newProgress = prevState.progress + increment;
        if (newProgress >= 100) {
          if (this.progressTimerRef) {
            clearInterval(this.progressTimerRef);
          }
          return { progress: 100 };
        }
        return { progress: newProgress };
      });
    }, interval);
  };

  /**
   * Handle close
   */
  private handleClose = () => {
    this.setState({ isClosing: true });

    // Wait for exit animation
    setTimeout(() => {
      if (this.props.onClose) {
        this.props.onClose(this.props);
      }
    }, 300);
  };

  /**
   * Handle click
   */
  private handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (this.props.onClick) {
      this.props.onClick(this.props);
    }
  };

  /**
   * Get color value based on toast type
   */
  private getColorValue = (): string => {
    const { theme, type } = this.props;

    const colorMap = {
      success: theme.colors.semantic.success,
      error: theme.colors.semantic.error,
      warning: theme.colors.semantic.warning,
      info: theme.colors.semantic.info
    };

    return colorMap[type] || colorMap.info;
  };

  /**
   * Get default icon based on toast type
   */
  private getDefaultIcon = (): ReactNode => {
    const { type } = this.props;

    const iconMap = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    return iconMap[type] || iconMap.info;
  };

  /**
   * Create toast item styles
   */
  private createToastItemStyles = (): string => {
    const { theme, className = '' } = this.props;
    const { isClosing, progress } = this.state;
    const toastColor = this.getColorValue();

    return css`
      display: flex;
      align-items: flex-start;
      gap: ${theme.spacing.sm};
      min-width: 300px;
      max-width: 400px;
      padding: ${theme.spacing.md};
      background-color: ${theme.colors.background};
      border: 1px solid ${theme.colors.border.medium};
      border-left: 4px solid ${toastColor};
      border-radius: ${theme.radius.md};
      box-shadow: ${theme.shadows.lg};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.sm};
      line-height: ${theme.typography.lineHeight.normal};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      transform: ${isClosing ? 'translateX(100%)' : 'translateX(0)'};
      opacity: ${isClosing ? 0 : 1};
      pointer-events: ${isClosing ? 'none' : 'auto'};
      cursor: pointer;

      &:hover {
        box-shadow: ${theme.shadows.xl};
        transform: ${isClosing ? 'translateX(100%)' : 'translateX(-2px)'};
      }

      /* Toast icon */
      .toast-item-icon {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: ${toastColor};
        font-weight: ${theme.typography.fontWeight.bold};
        border-radius: 50%;
        background-color: ${toastColor}20;
      }

      /* Toast content */
      .toast-item-content {
        flex: 1;
        min-width: 0;
      }

      .toast-item-title {
        font-weight: ${theme.typography.fontWeight.semibold};
        margin-bottom: ${theme.spacing.xs};
        color: ${theme.colors.text.primary};
      }

      .toast-item-message {
        color: ${theme.colors.textSecondary};
        word-wrap: break-word;
      }

      /* Toast actions */
      .toast-item-actions {
        flex-shrink: 0;
        display: flex;
        align-items: flex-start;
        gap: ${theme.spacing.xs};
      }

      /* Close button */
      .toast-item-close {
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: ${theme.colors.textSecondary};
        background: none;
        border: none;
        border-radius: ${theme.radius.sm};
        cursor: pointer;
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

        &:hover {
          background-color: ${theme.colors.background.secondary};
          color: ${theme.colors.text.primary};
        }
      }

      /* Progress bar */
      .toast-item-progress {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        background-color: ${toastColor};
        border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
        transition: width ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        width: ${100 - progress}%;
      }

      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border-width: 2px;
        border-left-width: 4px;
      }

      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        &:hover {
          transform: ${isClosing ? 'translateX(100%)' : 'translateX(0)'};
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      title,
      message,
      icon,
      closable = true,
      showProgress = false,
      render,
      className = '',
      testId
    } = this.props;

    // Use custom render if provided
    if (render) {
      return render(this.props);
    }

    return (
      <div
        className={cx('toast-item', this.createToastItemStyles(), className)}
        data-testid={testId}
        onClick={this.handleClick}
        role="alert"
        aria-live="polite"
      >
        {/* Icon */}
        <div className="toast-item-icon">
          {icon || this.getDefaultIcon()}
        </div>

        {/* Content */}
        <div className="toast-item-content">
          {title && (
            <div className="toast-item-title">
              {title}
            </div>
          )}
          <div className="toast-item-message">
            {message}
          </div>
        </div>

        {/* Actions */}
        {(closable || showProgress) && (
          <div className="toast-item-actions">
            {closable && (
              <button
                className="toast-item-close"
                onClick={(e) => {
                  e.stopPropagation();
                  this.handleClose();
                }}
                aria-label="Close notification"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Progress bar */}
        {showProgress && (
          <div className="toast-item-progress" />
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for ToastItem
 */
const ToastItemWithRef = forwardRef<HTMLDivElement, IToastItemProps>(
  (props, ref) => {
    return <ToastItem {...props} ref={ref as any} />;
  }
);

ToastItemWithRef.displayName = 'ToastItem';

export default ToastItemWithRef;
