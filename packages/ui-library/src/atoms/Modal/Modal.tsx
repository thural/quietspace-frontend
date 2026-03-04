/**
 * Modal Component
 * 
 * Enterprise-grade modal dialog component with comprehensive functionality
 * including overlay, backdrop, and accessibility features.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IModalProps } from './interfaces/IModal';

/**
 * Modal component state interface
 */
interface IModalState {
  /** Whether modal is open */
  isOpen: boolean;
  /** Error information */
  error?: Error | null;
}

/**
 * Modal Component
 * 
 * Enterprise-grade modal dialog with comprehensive functionality
 * including overlay, backdrop, and accessibility features.
 */
export class Modal extends PureComponent<IModalProps, IModalState> {
  static defaultProps: Partial<IModalProps> = {
    isOpen: false,
    showCloseButton: true,
    showBackdrop: true,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    size: 'md'
  };

  constructor(props: IModalProps) {
    super(props);
    this.state = {
      isOpen: props.isOpen || false,
      error: null
    };
  }

  /**
   * Handle escape key press
   */
  private handleEscape = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.props.closeOnEscape) {
      this.props.onClose?.();
    }
  };

  /**
   * Handle backdrop click
   */
  private handleBackdropClick = (): void => {
    if (this.props.closeOnOutsideClick) {
      this.props.onClose?.();
    }
  };

  /**
   * Handle modal close
   */
  private handleClose = (): void => {
    this.props.onClose?.();
  };

  componentDidMount(): void {
    // Add escape key listener
    document.addEventListener('keydown', this.handleEscape);
  }

  componentWillUnmount(): void {
    // Remove escape key listener
    document.removeEventListener('keydown', this.handleEscape);
  }

  render(): ReactNode {
    const {
      isOpen,
      title,
      children,
      size = 'md',
      showCloseButton = true,
      showBackdrop = true,
      modalClassName,
      backdropClassName,
      theme,
      className,
      testId
    } = this.props;

    if (!isOpen) {
      return null;
    }

    const modalStyles = css`
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      outline: none;
    `;

    const backdropStyles = css`
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 999;
    `;

    const sizeStyles = {
      xs: css`max-width: 300px;`,
      sm: css`max-width: 400px;`,
      md: css`max-width: 500px;`,
      lg: css`max-width: 700px;`,
      xl: css`max-width: 900px;`
    };

    return (
      <>
        {showBackdrop && (
          <div
            className={cx('modal-backdrop', backdropClassName)}
            style={backdropStyles}
            onClick={this.handleBackdropClick}
            data-testid={testId ? `${testId}-backdrop` : undefined}
          />
        )}
        <div
          className={cx('modal', modalClassName, className)}
          style={modalStyles}
          data-testid={testId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? `${testId}-title` : undefined}
        >
          {title && (
            <div className="modal-header">
              <h2 id={testId ? `${testId}-title` : undefined}>
                {title}
              </h2>
              {showCloseButton && (
                <button
                  className="modal-close"
                  onClick={this.handleClose}
                  aria-label="Close modal"
                >
                  ×
                </button>
              )}
            </div>
          )}
          <div className="modal-content">
            {children}
          </div>
        </div>
      </>
    );
  }
}
