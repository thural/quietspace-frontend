import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IErrorToastProps, IErrorToastState } from './interfaces/IErrorToast';
import {
  createErrorToastStyles,
  createToastIconStyles,
  createToastContentStyles,
  createToastMessageStyles,
  createCloseButtonStyles,
  createProgressStyles,
  createResponsiveStyles
} from './styles/ErrorToast.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Error Toast Component
 * 
 * Enterprise-grade error toast notification component with
 * auto-dismiss functionality and theme integration. Follows class-based
 * architecture with proper error boundaries and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class ErrorToast extends PureComponent<IErrorToastProps, IErrorToastState> {
  private dismissTimer: NodeJS.Timeout | null = null;
  private progressTimer: NodeJS.Timeout | null = null;

  constructor(props: IErrorToastProps) {
    super(props);
    this.state = {
      error: null,
      progress: 0
    };
  }

  public override componentDidMount(): void {
    if (this.props.isVisible && this.props.error.duration && this.props.error.duration > 0) {
      this.startDismissTimer();
      this.startProgressTimer();
    }
  }

  public override componentDidUpdate(prevProps: IErrorToastProps): void {
    // Handle visibility changes
    if (!prevProps.isVisible && this.props.isVisible) {
      this.startDismissTimer();
      this.startProgressTimer();
    } else if (prevProps.isVisible && !this.props.isVisible) {
      this.clearTimers();
    }
  }

  public override componentWillUnmount(): void {
    this.clearTimers();
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorToast caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Start dismiss timer
   */
  private startDismissTimer = (): void => {
    const duration = this.props.error.duration || 5000;
    this.dismissTimer = setTimeout(() => {
      if (this.props.onClose) {
        this.props.onClose();
      }
    }, duration);
  };

  /**
   * Start progress timer
   */
  private startProgressTimer = (): void => {
    const duration = this.props.error.duration || 5000;
    const interval = 50; // Update every 50ms
    const steps = duration / interval;
    let currentStep = 0;

    this.progressTimer = setInterval(() => {
      currentStep++;
      const progress = Math.min((currentStep / steps) * 100, 100);
      this.setState({ progress });

      if (progress >= 100) {
        this.clearProgressTimer();
      }
    }, interval);
  };

  /**
   * Clear all timers
   */
  private clearTimers = (): void => {
    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
      this.dismissTimer = null;
    }
    this.clearProgressTimer();
  };

  /**
   * Clear progress timer
   */
  private clearProgressTimer = (): void => {
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  };

  /**
   * Handle toast click
   */
  private handleToastClick = (): void => {
    if (this.props.onClick) {
      this.props.onClick(this.props.error);
    }
  };

  /**
   * Handle close action
   */
  private handleClose = (): void => {
    if (this.props.onClose) {
      this.props.onClose();
    }
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => (
    <Container variant="default" className={css`
      padding: ${this.props.theme.spacing.lg};
      background: ${this.props.theme.colors.semantic.error};
      color: ${this.props.theme.colors.text.inverse};
      border-radius: ${this.props.theme.radius.md};
      text-align: center;
    `}>
      <Text variant="h6" className={css`margin-bottom: ${this.props.theme.spacing.sm};`}>
        🚨 Toast Error
      </Text>

      <Text variant="body2" className={css`margin: 0 0 ${this.props.theme.spacing.md} 0;`}>
        {error.message}
      </Text>

      <Button
        variant="primary"
        size="sm"
        theme={this.props.theme}
        onClick={() => window.location.reload()}
      >
        🔄 Reload
      </Button>
    </Container>
  );

  public override render(): ReactNode {
    if (this.state.error) {
      return this.renderError(this.state.error);
    }

    const { error, theme, className, testId } = this.props;

    if (!this.props.isVisible) {
      return null;
    }

    const toastStyles = createErrorToastStyles(theme, {
      size: this.props.size,
      variant: this.props.variant,
      showClose: this.props.showClose,
      showIcon: this.props.showIcon,
      showProgress: this.props.showProgress,
      isVisible: this.props.isVisible
    });

    const iconStyles = createToastIconStyles(theme);
    const contentStyles = createToastContentStyles(theme);
    const messageStyles = createToastMessageStyles(theme);
    const closeButtonStyles = createCloseButtonStyles(theme);
    const progressStyles = createProgressStyles(theme, this.state.progress || 0);

    return (
      <div
        className={css`
          ${toastStyles}
          ${createResponsiveStyles(theme)}
          ${className || ''}
        `}
        data-testid={testId}
        onClick={this.handleToastClick}
        role="alert"
        aria-live="polite"
      >
        {this.props.showIcon && (
          <div className={css`${iconStyles}`} role="img" aria-label="Error icon">
            <Text variant="body1">⚠️</Text>
          </div>
        )}

        <Container variant="default" className={css`${contentStyles}`}>
          <Container variant="default" className={css`${messageStyles}`}>
            <Text variant="body2">{error.message}</Text>
          </Container>
        </Container>

        {this.props.showClose && (
          <Button
            variant="ghost"
            size="xs"
            theme={theme}
            className={css`${closeButtonStyles}`}
            onClick={this.handleClose}
            aria-label="Dismiss error toast"
          >
            <Text variant="body1">✕</Text>
          </Button>
        )}

        {this.props.showProgress && (
          <div
            className={css`
              ${progressStyles}
            `}
            role="progressbar"
            aria-valuenow={this.state.progress || 0}
            aria-valuemin={0 as const}
            aria-valuemax={100 as const}
          />
        )}
      </div>
    );
  }
}

export default ErrorToast;
