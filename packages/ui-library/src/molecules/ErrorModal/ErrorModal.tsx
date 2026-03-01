/** @jsx jsx */
/** @jsxFrag */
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
        🚨 Modal Error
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
        <div className={css`
          ${contentStyles}
        `}>
          {/* Modal Header */}
          <div className={css`
            ${headerStyles}
          `}>
            <h2
              id="error-modal-title"
              className={css`
                ${titleStyles}
              `}
            >
              {this.props.showIcon && (
                <span className={css`
                  margin-right: ${theme.spacing.sm};
                  font-size: ${theme.typography.fontSize.xl};
                `} role="img" aria-label="Error icon">
                  ⚠️
                </span>
              )}
              Error
            </h2>

            {this.props.showClose && (
              <button
                className={css`
                  ${closeButtonStyles}
                `}
                onClick={this.handleClose}
                aria-label="Close error modal"
              >
                ✕
              </button>
            )}
          </div>

          {/* Modal Body */}
          <div className={css`
            ${bodyStyles}
          `}>
            <div className={css`
              ${messageStyles}
            `}>
              {error.message}
            </div>

            {error.details && (
              <div className={css`
                ${detailsStyles}
              `}>
                <strong>Details:</strong>
                <pre>{error.details}</pre>
              </div>
            )}
          </div>

          {/* Modal Actions */}
          {this.props.showActions && error.suggestedActions && error.suggestedActions.length > 0 && (
            <div className={css`
              ${actionsStyles}
            `}>
              {error.suggestedActions.map((action, index) => {
                const buttonStyles = createActionButtonStyles(theme, index === 0 ? 'primary' : 'secondary');

                return (
                  <button
                    key={index}
                    className={css`
                      ${buttonStyles}
                    `}
                    onClick={() => this.handleAction(action)}
                  >
                    {action}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default ErrorModal;
