/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IModalProps, IModalState, ModalPosition, ModalAnimationState, IModalAction } from './interfaces/IModal';
import {
  createUnifiedModalStyles,
  createBackdropStyles,
  createResponsiveStyles
} from './styles/Modal.styles';

/**
 * Modal Component
 * 
 * Enterprise-grade modal component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Modal extends React.PureComponent<IModalProps, IModalState> {
  static defaultProps: Partial<IModalProps> = {
    size: 'md',
    variant: 'default',
    position: 'center',
    closeable: true,
    backdropCloseable: true,
    escapeCloseable: true,
    centered: false,
    scrollable: false,
    animated: true,
    showCloseButton: true,
    backdropBlur: false,
    backdropOpacity: 0.5,
    padding: 'md',
    radius: 'md',
    trapFocus: true,
    restoreFocus: true,
    blockScroll: false,
    showOverlay: true,
    closeOnOverlayClick: true,
    closeOnOutsideClick: false,
    closeOnEscape: true,
    draggable: false,
    resizable: false,
    persistent: false
  };

  private modalRef = React.createRef<HTMLDivElement>();
  private backdropRef = React.createRef<HTMLDivElement>();
  private previousActiveElement: HTMLElement | null = null;
  private keydownHandler: (event: KeyboardEvent) => void;

  constructor(props: IModalProps) {
    super(props);

    this.state = {
      isMounted: false,
      isAnimating: false,
      isVisible: false,
      isBackdropClicked: false,
      isEscapePressed: false,
      animationState: props.isOpen ? 'entered' : 'exited',
      wasOpen: false
    };

    this.keydownHandler = this.handleKeyDown.bind(this);
  }

  /**
   * Component did mount - set up modal
   */
  public override componentDidMount(): void {
    const { isOpen, onBeforeOpen, trapFocus } = this.props;

    if (isOpen) {
      if (onBeforeOpen) {
        onBeforeOpen();
      }

      this.setState({ isVisible: true, isMounted: true });

      // Set up focus trap
      if (trapFocus) {
        this.setupFocusTrap();
      }

      // Set up keyboard listeners
      document.addEventListener('keydown', this.keydownHandler);

      // Prevent body scroll
      this.preventBodyScroll();
    }
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IModalProps): void {
    const { isOpen } = this.props;
    const { isVisible } = this.state;

    if (prevProps.isOpen !== isOpen) {
      if (isOpen && !isVisible) {
        this.openModal();
      } else if (!isOpen && isVisible) {
        this.closeModal();
      }
    }
  }

  /**
   * Component will unmount - clean up modal
   */
  public override componentWillUnmount(): void {
    const { isMounted } = this.state;

    if (isMounted) {
      this.cleanup();
    }
  }

  /**
   * Open modal
   */
  private openModal = (): void => {
    const { onAfterOpen, trapFocus } = this.props;

    this.setState({
      isVisible: true,
      isAnimating: true
    }, () => {
      this.setState({ isAnimating: false });

      if (onAfterOpen) {
        onAfterOpen();
      }

      // Set up focus trap after animation
      if (trapFocus) {
        setTimeout(() => this.setupFocusTrap(), 100);
      }
    });
  };

  /**
   * Close modal
   */
  private closeModal = (): void => {
    const { closeable, onClose, onAfterClose } = this.props;

    if (!closeable) {
      return;
    }

    this.setState({
      isVisible: false,
      isAnimating: true
    }, () => {
      this.setState({
        isAnimating: false,
        isBackdropClicked: false,
        isEscapePressed: false
      });

      if (onClose) {
        onClose();
      }

      if (onAfterClose) {
        setTimeout(() => onAfterClose(), 300);
      }
    });
  };

  /**
   * Set up focus trap
   */
  private setupFocusTrap = (): void => {
    const focusableElements = this.modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements && focusableElements.length > 0) {
      this.previousActiveElement = document.activeElement as HTMLElement;
      (focusableElements[0] as HTMLElement).focus();
    }
  };

  /**
   * Remove focus trap
   */
  private removeFocusTrap = (): void => {
    if (this.previousActiveElement) {
      this.previousActiveElement.focus();
      this.previousActiveElement = null;
    }
  };

  /**
   * Handle keyboard events
   */
  private handleKeyDown = (event: KeyboardEvent): void => {
    const { escapeCloseable } = this.props;

    if (event.key === 'Escape' && escapeCloseable) {
      this.setState({ isEscapePressed: true });
      this.closeModal();
    }
  };

  /**
   * Handle backdrop click
   */
  private handleBackdropClick = (): void => {
    const { backdropCloseable } = this.props;

    if (backdropCloseable) {
      this.setState({ isBackdropClicked: true });
      this.closeModal();
    }
  };

  /**
   * Handle close button click
   */
  private handleCloseClick = (): void => {
    this.closeModal();
  };

  /**
   * Prevent body scroll
   */
  private preventBodyScroll = (): void => {
    const { blockScroll } = this.props;

    if (!blockScroll) {
      document.body.style.overflow = 'hidden';
    }
  };

  /**
   * Restore body scroll
   */
  private restoreBodyScroll = (): void => {
    document.body.style.overflow = '';
  };

  /**
   * Clean up modal
   */
  private cleanup = (): void => {
    const { restoreFocus } = this.props;

    // Remove keyboard listeners
    document.removeEventListener('keydown', this.keydownHandler);

    // Restore focus
    if (restoreFocus) {
      this.removeFocusTrap();
    }

    // Restore body scroll
    this.restoreBodyScroll();

    this.setState({ isMounted: false });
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
          🚨 Modal Error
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
      size = 'md',
      variant = 'default',
      position = 'center',
      title,
      children,
      footer,
      actions,
      closeable = true,
      backdropCloseable = true,
      escapeCloseable = true,
      centered = false,
      scrollable = false,
      animated = true,
      showCloseButton = true,
      closeButtonIcon,
      backdropBlur = false,
      backdropOpacity = 0.5,
      maxWidth,
      maxHeight,
      padding = 'md',
      radius = 'md',
      draggable = false,
      resizable = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaModal = true,
      trapFocus = true,
      restoreFocus = true,
      blockScroll = false
    } = this.props;

    const { isMounted, isVisible, isAnimating, animationState } = this.state;

    const modalStyles = createUnifiedModalStyles(theme, {
      size,
      variant,
      position,
      isOpen: isVisible,
      animated,
      backdropBlur: backdropBlur ? backdropBlur : false,
      draggable,
      resizable,
      animationState,
      centered,
      scrollable,
      radius,
      padding
    });
    const backdropStyles = createBackdropStyles(theme, backdropOpacity, backdropBlur ? true : false);
    const responsiveStyles = createResponsiveStyles(theme);

    if (!isOpen && !isMounted) {
      return null;
    }

    return (
      <div className={css`${modalStyles} ${responsiveStyles} ${className || ''}`}>
        {/* Backdrop */}
        <div
          ref={this.backdropRef}
          className={css`modal-backdrop ${backdropStyles}`}
          onClick={backdropCloseable ? this.handleBackdropClick : undefined}
          style={{ opacity: isAnimating ? 0 : 1 }}
        />

        {/* Modal Content */}
        <div
          ref={this.modalRef}
          className={css`
            modal-content
            ${isAnimating ? 'modal-enter' : ''}
            ${isVisible && !isAnimating ? 'modal-enter-active' : ''}
            ${!isVisible && isAnimating ? 'modal-exit' : ''}
            ${!isVisible && !isAnimating ? 'modal-exit-active' : ''}
          `}
          id={id}
          role="dialog"
          aria-modal={ariaModal}
          aria-labelledby={title ? `${id}-title` : undefined}
          aria-describedby={ariaDescribedBy}
          aria-label={ariaLabel}
          style={{
            maxWidth,
            maxHeight
          }}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="modal-header">
              {title && (
                <div className="modal-title" id={`${id}-title`}>
                  {title}
                </div>
              )}

              {showCloseButton && closeable && (
                <button
                  className="modal-close"
                  onClick={this.handleCloseClick}
                  aria-label="Close modal"
                  title="Close (Escape key)"
                >
                  {closeButtonIcon || '×'}
                </button>
              )}
            </div>
          )}

          {/* Body */}
          {children && (
            <div className="modal-body">
              {children}
            </div>
          )}

          {/* Footer */}
          {footer && (
            <div className="modal-footer">
              {footer}
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default Modal;
