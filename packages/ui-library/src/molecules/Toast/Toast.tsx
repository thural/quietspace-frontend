/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IToastProps, IToastState, IToastItem } from './interfaces/IToast';
import {
  createUnifiedToastStyles,
  createContainerStyles,
  createResponsiveStyles
} from './styles/Toast.styles';

/**
 * Toast Component
 * 
 * Enterprise-grade toast notification component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Toast extends React.PureComponent<IToastProps, IToastState> {
  static defaultProps: Partial<IToastProps> = {
    variant: 'default',
    size: 'md',
    position: 'top-right',
    autoClose: true,
    duration: 5000,
    showCloseButton: true,
    showProgress: false,
    persistent: false,
    clickable: false,
    animationDuration: 300,
    ariaLive: 'polite',
    maxToasts: 5,
    spacing: 'md',
    pauseOnHover: true
  };

  private progressInterval: NodeJS.Timeout | null = null;
  private hoverTimeout: NodeJS.Timeout | null = null;

  constructor(props: IToastProps) {
    super(props);

    this.state = {
      isMounted: false,
      isAnimating: false,
      isVisible: props.isOpen || false,
      progress: 0,
      isHovered: false,
      remainingTime: props.duration || 5000,
      toastQueue: props.toasts || [],
      nextKey: 1
    };
    this.progressInterval = null;
    this.hoverTimeout = null;
  }

  /**
   * Component did mount - set up toast
   */
  public override componentDidMount(): void {
    const { isOpen, onBeforeOpen, onAfterOpen } = this.props;

    this.setState({ isMounted: true });

    if (isOpen) {
      if (onBeforeOpen) {
        onBeforeOpen();
      }

      this.openToast();

      if (onAfterOpen) {
        setTimeout(() => onAfterOpen(), 100);
      }
    }
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IToastProps): void {
    const { isOpen, duration, autoClose } = this.props;
    const { isVisible } = this.state;

    if (prevProps.isOpen !== isOpen) {
      if (isOpen && !isVisible) {
        this.openToast();
      } else if (!isOpen && isVisible) {
        this.closeToast();
      }
    }

    if (prevProps.duration !== duration) {
      this.setState({ remainingTime: duration || 5000 });
    }
  }

  /**
   * Component will unmount - clean up toast
   */
  public override componentWillUnmount(): void {
    const { isMounted } = this.state;

    if (isMounted) {
      this.cleanup();
    }
  }

  /**
   * Open toast
   */
  private openToast = (): void => {
    const { autoClose, duration, showProgress } = this.props;

    this.setState({
      isVisible: true,
      isAnimating: true,
      progress: 0,
      remainingTime: duration || 5000
    }, () => {
      this.setState({ isAnimating: false });
    });

    if (autoClose && duration && showProgress) {
      this.startProgressTimer(duration);
    } else if (autoClose && duration) {
      this.setAutoCloseTimer(duration);
    }
  };

  /**
   * Close toast
   */
  private closeToast = (): void => {
    const { onClose, onAfterClose } = this.props;

    this.setState({
      isVisible: false,
      isAnimating: true,
      progress: 100
    }, () => {
      this.setState({ isAnimating: false });

      if (onClose) {
        onClose();
      }

      if (onAfterClose) {
        setTimeout(() => onAfterClose(), 300);
      }
    });

    this.cleanup();
  };

  /**
   * Start progress timer
   */
  private startProgressTimer = (duration: number): void => {
    const interval = 50; // Update every 50ms
    const totalSteps = duration / interval;
    let currentStep = 0;

    this.progressInterval = setInterval(() => {
      currentStep++;
      const progress = Math.min((currentStep / totalSteps) * 100, 100);
      const remainingTime = Math.max(duration - (currentStep * interval), 0);

      this.setState({ progress, remainingTime });

      if (currentStep >= totalSteps) {
        this.closeToast();
      }
    }, interval);
  };

  /**
   * Set auto close timer
   */
  private setAutoCloseTimer = (duration: number): void => {
    this.progressInterval = setTimeout(() => {
      this.closeToast();
    }, duration);
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { clickable, onClick } = this.props;

    if (clickable && onClick) {
      onClick();
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { autoClose } = this.props;

    if (autoClose) {
      this.setState({ isHovered: true });

      // Pause auto-close when hovered
      if (this.progressInterval) {
        clearInterval(this.progressInterval);
        this.progressInterval = null;
      }
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { autoClose, duration } = this.props;
    const { remainingTime } = this.state;

    if (autoClose && remainingTime > 0) {
      this.setState({ isHovered: false });

      // Resume auto-close when not hovered
      if (!this.progressInterval && duration) {
        this.startProgressTimer(remainingTime);
      }
    }
  };

  /**
   * Handle close button click
   */
  private handleCloseClick = (): void => {
    this.closeToast();
  };

  /**
   * Clean up timers
   */
  private cleanup = (): void => {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }

    if (this.hoverTimeout) {
      clearTimeout(this.hoverTimeout);
      this.hoverTimeout = null;
    }
  };

  /**
   * Get toast icon based on variant
   */
  private getToastIcon = (): ReactNode => {
    const { variant } = this.props;

    const iconMap: Record<string, ReactNode> = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ',
      default: 'ℹ'
    };

    return iconMap[variant || 'default'];
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Toast Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      isOpen,
      variant = 'default',
      size = 'md',
      position = 'top-right',
      title,
      message,
      description,
      autoClose = true,
      duration = 5000,
      showCloseButton = true,
      closeButtonIcon,
      showProgress = false,
      persistent = false,
      clickable = false,
      onClick,
      onClose,
      onAfterClose,
      onBeforeOpen,
      onAfterOpen,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite',
      zIndex,
      maxWidth,
      animationDuration = 300,
      maxToasts = 5,
      spacing = 'md',
      pauseOnHover = true
    } = this.props;

    const { isMounted, isVisible, isAnimating, progress, isHovered, toastQueue } = this.state;

    if (!isMounted) {
      return null;
    }

    const toastStyles = createUnifiedToastStyles(theme, {
      variant,
      size,
      position,
      isOpen: isVisible,
      showProgress,
      clickable,
      animationDuration,
      spacing,
      maxToasts,
      pauseOnHover,
      zIndex
    });
    const containerStyles = createContainerStyles(theme);
    const responsiveStyles = createResponsiveStyles(theme);

    const icon = this.getToastIcon();
    const showIcon = variant !== 'default';
    const showContent = title || message || description;
    const shouldAutoClose = autoClose && !persistent && !isHovered;

    return (
      <div className={css`${containerStyles} ${responsiveStyles}`}>
        <div
          id={id}
          className={css`
            toast
            ${toastStyles}
            ${className || ''}
            ${isAnimating ? 'toast-entering' : ''}
            ${isVisible && !isAnimating ? 'toast-visible' : ''}
            ${!isVisible && !isAnimating ? 'toast-hidden' : ''}
          `}
          data-testid={testId}
          role="alert"
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-live={ariaLive}
          onClick={clickable ? this.handleClick : undefined}
          onMouseEnter={shouldAutoClose ? this.handleMouseEnter : undefined}
          onMouseLeave={shouldAutoClose ? this.handleMouseLeave : undefined}
          style={{
            maxWidth
          }}
        >
          {showIcon && (
            <div className="toast-icon">
              {icon}
            </div>
          )}

          {showContent && (
            <div className="toast-content">
              {title && (
                <div className="toast-title">
                  {title}
                </div>
              )}

              {message && (
                <div className="toast-message">
                  {message}
                </div>
              )}

              {description && (
                <div className="toast-description">
                  {description}
                </div>
              )}
            </div>
          )}

          {showCloseButton && (
            <button
              className="toast-close"
              onClick={this.handleCloseClick}
              aria-label="Close notification"
              title="Close (Escape key)"
            >
              {closeButtonIcon || '×'}
            </button>
          )}

          {showProgress && shouldAutoClose && (
            <div className="toast-progress">
              <div
                className="toast-progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default Toast;
