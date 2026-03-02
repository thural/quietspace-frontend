import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IErrorAlertProps, IErrorAlertState } from './interfaces/IErrorAlert';
import {
  createErrorAlertStyles,
  createErrorIconStyles,
  createErrorContentStyles,
  createErrorMessageStyles,
  createErrorDetailsStyles,
  createDismissButtonStyles,
  createResponsiveStyles
} from './styles/ErrorAlert.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Error Alert Component
 * 
 * Enterprise-grade error alert display component with dismissible
 * functionality and theme integration. Follows class-based
 * architecture with proper error boundaries.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class ErrorAlert extends PureComponent<IErrorAlertProps, IErrorAlertState> {
  private dismissTimer: NodeJS.Timeout | null = null;

  constructor(props: IErrorAlertProps) {
    super(props);
    this.state = { error: null };
  }

  public override componentDidMount(): void {
    // Set up auto-dismiss timer if enabled
    if (this.props.autoDismiss && this.props.autoDismissDelay && this.props.autoDismissDelay > 0) {
      this.dismissTimer = setTimeout(() => {
        this.handleDismiss();
      }, this.props.autoDismissDelay);
    }
  }

  public override componentWillUnmount(): void {
    // Clear auto-dismiss timer
    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
      this.dismissTimer = null;
    }
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorAlert caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Handle dismiss action
   */
  private handleDismiss = (): void => {
    if (this.props.onDismiss) {
      this.props.onDismiss();
    }
  };

  /**
   * Handle alert click
   */
  private handleAlertClick = (): void => {
    if (this.props.onClick) {
      this.props.onClick(this.props.error);
    }
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => (
    <div className={css`
      padding: ${this.props.theme.spacing.lg};
      background: ${this.props.theme.colors.semantic.error};
      color: ${this.props.theme.colors.text.inverse};
      border-radius: ${this.props.theme.radius.md};
      text-align: center;
    `}>
      <div className={css`
        font-size: ${this.props.theme.typography.fontSize.lg};
        font-weight: ${this.props.theme.typography.fontWeight.semibold};
        margin-bottom: ${this.props.theme.spacing.sm};
      `}>
        🚨 Component Error
      </div>

      <p className={css`
        font-size: ${this.props.theme.typography.fontSize.base};
        margin: 0 0 ${this.props.theme.spacing.md} 0;
      `}>
        {error.message}
      </p>

      <button
        onClick={() => window.location.reload()}
        className={css`
          padding: ${this.props.theme.spacing.sm} ${this.props.theme.spacing.md};
          background: ${this.props.theme.colors.brand[500]};
          color: ${this.props.theme.colors.text.inverse};
          border: none;
          border-radius: ${this.props.theme.radius.sm};
          font-size: ${this.props.theme.typography.fontSize.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover {
            background: ${this.props.theme.colors.brand[600]};
          }
        `}
      >
        🔄 Reload
      </button>
    </div>
  );

  public override render(): ReactNode {
    if (this.state.error) {
      return this.renderError(this.state.error);
    }

    const { error, theme, className, testId } = this.props;

    const alertStyles = createErrorAlertStyles(theme, {
      size: this.props.size,
      variant: this.props.variant,
      showDismiss: this.props.showDismiss,
      showIcon: this.props.showIcon,
      autoDismiss: this.props.autoDismiss
    });

    const iconStyles = createErrorIconStyles(theme);
    const contentStyles = createErrorContentStyles(theme);
    const messageStyles = createErrorMessageStyles(theme);
    const detailsStyles = createErrorDetailsStyles(theme);
    const dismissStyles = createDismissButtonStyles(theme);

    return (
      <article
        className={css`
          ${alertStyles}
          ${createResponsiveStyles(theme)}
        ${className || ''}
        `}
        data-testid={testId}
        onClick={this.handleAlertClick}
        role="alert"
        aria-live="polite"
      >
        {this.props.showIcon && (
          <div className={iconStyles} role="img" aria-label="Error icon">
            ⚠️
          </div>
        )}

        <Container variant="default" className={contentStyles}>
          <Text variant="body2" className={messageStyles}>
            {error.message}
          </Text>

          {error.details && (
            <Text variant="caption" className={detailsStyles}>
              {error.details}
            </Text>
          )}

          {error.timestamp && (
            <Text
              variant="caption"
              className={css`
                font-size: ${theme.typography.fontSize.xs};
                color: inherit;
                opacity: 0.7;
                margin-top: ${theme.spacing.xs};
              `}
            >
              {new Date(error.timestamp).toLocaleString()}
            </Text>
          )}
        </Container>

        {this.props.showDismiss && (
          <Button
            variant="ghost"
            size="xs"
            theme={theme}
            className={dismissStyles}
            onClick={this.handleDismiss}
            aria-label="Dismiss error"
            title="Dismiss error"
          >
            ✕
          </Button>
        )}
      </article>
    );
  }
}

export default ErrorAlert;
