import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IErrorModalProps, IErrorModalState } from './interfaces/IErrorModal';
import {
  createErrorModalStyles,
  createModalContentStyles,
  createModalHeaderStyles,
  createModalTitleStyles,
  createModalBodyStyles,
  createErrorMessageStyles,
  createErrorDetailsStyles,
  createModalActionsStyles,
  createActionButtonStyles,
  createCloseButtonStyles,
  createResponsiveStyles
} from './styles/ErrorModal.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Error Modal Component
 * 
 * Enterprise-grade error modal display component with overlay
 * functionality and theme integration. Follows class-based
 * architecture with proper error boundaries and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class ErrorModal extends PureComponent<IErrorModalProps, IErrorModalState> {
  private escapeListener: ((event: KeyboardEvent) => void) | null = null;

  constructor(props: IErrorModalProps) {
    super(props);
    this.state = { error: null };
  }

  public override componentDidMount(): void {
    // Add escape key listener
    if (this.props.isOpen) {
      this.addEscapeListener();
    }
  }

  public override componentDidUpdate(prevProps: IErrorModalProps): void {
    // Manage escape key listener based on modal state
    if (!prevProps.isOpen && this.props.isOpen) {
      this.addEscapeListener();
    } else if (prevProps.isOpen && !this.props.isOpen) {
      this.removeEscapeListener();
    }
  }

  public override componentWillUnmount(): void {
    this.removeEscapeListener();
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorModal caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Add escape key listener
   */
  private addEscapeListener = (): void => {
    this.escapeListener = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (this.props.onEscape) {
          this.props.onEscape();
        }
      }
    };
    document.addEventListener('keydown', this.escapeListener);
  };

  /**
   * Remove escape key listener
   */
  private removeEscapeListener = (): void => {
    if (this.escapeListener) {
      document.removeEventListener('keydown', this.escapeListener);
      this.escapeListener = null;
    }
  };

  /**
   * Handle backdrop click
   */
  private handleBackdropClick = (event: React.MouseEvent): void => {
    if (event.target === event.currentTarget) {
      if (this.props.onBackdropClick) {
        this.props.onBackdropClick();
      }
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
   * Handle action click
   */
  private handleAction = (action: string): void => {
    if (this.props.onAction) {
      this.props.onAction(action);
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
      <div className={css`
        font-size: ${this.props.theme.typography.fontSize.lg};
        font-weight: ${this.props.theme.typography.fontWeight.semibold};
        margin-bottom: ${this.props.theme.spacing.sm};
      `}>
        🚨 ErrorModal Error
      </div>

      <Text variant="body2" className={css`margin: 0 0 ${this.props.theme.spacing.md} 0; font-size: ${this.props.theme.typography.fontSize.base};`}>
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

    if (!this.props.isOpen) {
      return null;
    }

    const modalStyles = createErrorModalStyles(theme, {
      size: this.props.size,
      variant: this.props.variant,
      isOpen: this.props.isOpen
    });

    const contentStyles = createModalContentStyles(theme, {
      size: this.props.size,
      variant: this.props.variant
    });

    const headerStyles = createModalHeaderStyles(theme);
    const titleStyles = createModalTitleStyles(theme);
    const bodyStyles = createModalBodyStyles(theme);
    const messageStyles = createErrorMessageStyles(theme);
    const detailsStyles = createErrorDetailsStyles(theme);
    const actionsStyles = createModalActionsStyles(theme);
    const closeButtonStyles = createCloseButtonStyles(theme);

    return (
      <div
        className={css`
          ${modalStyles}
          ${createResponsiveStyles(theme)}
          ${className || ''}
        `}
        data-testid={testId}
        onClick={this.handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="error-modal-title"
      >
        <Container variant="default" className={css`${contentStyles}`}>
          {/* Modal Header */}
          <Container variant="default" className={css`${headerStyles}`}>
            <Text
              id="error-modal-title"
              variant="h2"
              className={css`${titleStyles}`}
            >
              {this.props.showIcon && (
                <span
                  className={css`
                    margin-right: ${theme.spacing.sm};
                    font-size: ${theme.typography.fontSize.xl};
                  `}
                  role="img"
                  aria-label="Error icon"
                >
                  ⚠️
                </span>
              )}
              Error
            </Text>

            {this.props.showClose && (
              <Button
                variant="ghost"
                size="xs"
                theme={theme}
                className={css`${closeButtonStyles}`}
                onClick={this.handleClose}
                aria-label="Close error modal"
              >
                ✕
              </Button>
            )}
          </Container>

          {/* Modal Body */}
          <Container variant="default" className={css`${bodyStyles}`}>
            <Container variant="default" className={css`${messageStyles}`}>
              <Text variant="body2">{error.message}</Text>
            </Container>

            {error.details && (
              <Container variant="default" className={css`${detailsStyles}`}>
                <Text variant="body2"><strong>Details:</strong></Text>
                <pre>{error.details}</pre>
              </Container>
            )}
          </Container>

          {/* Modal Actions */}
          {this.props.showActions && error.suggestedActions && error.suggestedActions.length > 0 && (
            <Container variant="default" className={css`${actionsStyles}`}>
              {error.suggestedActions.map((action, index) => {
                const buttonStyles = createActionButtonStyles(theme, index === 0 ? 'primary' : 'secondary');

                return (
                  <Button
                    key={index}
                    variant={index === 0 ? 'primary' : 'secondary'}
                    size="sm"
                    theme={theme}
                    className={css`${buttonStyles}`}
                    onClick={() => this.handleAction(action)}
                  >
                    {action}
                  </Button>
                );
              })}
            </Container>
          )}
        </Container>
      </div>
    );
  }
}

export default ErrorModal;
