import { cx } from '@emotion/css';
import { ReactNode, createRef } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { IModalProps, IModalState } from './interfaces/IModal';
import {
  createModalOverlayStyles,
  createModalContainerStyles,
  modalHeaderStyles,
  modalContentStyles,
  modalFooterStyles,
  modalActionStyles
} from './styles/Modal.styles';

/*createM
 *createMExtended props interface for Modal component
 */
interface IModalExtendedProps extends IModalProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Extended state interface for Modal component
 */
interface IModalExtendedState extends IModalState, IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise Modal Component
 * 
 * A versatile modal component that provides overlay dialogs with
 * customizable content, actions, and animations. Built using enterprise
 * BaseClassComponent pattern with proper lifecycle management.
 */
export class Modal extends BaseClassComponent<IModalExtendedProps, IModalExtendedState> {
  private modalRef = createRef<HTMLDivElement>();
  private escapeKeyHandler = (event: KeyboardEvent): void => this.handleEscapeKey(event);
  private outsideClickHandler = (event: MouseEvent): void => this.handleOutsideClick(event);

  static defaultProps: Partial<IModalExtendedProps> = {
    size: 'md',
    closeOnOutsideClick: true,
    closeOnEscape: true,
    showCloseButton: true,
    centered: true,
    showBackdrop: true,
    backdropBlur: 'md'
  };

  protected getInitialState(): Partial<IModalExtendedState> {
    return {
      isAnimating: false,
      animationState: 'exited'
    };
  }

  protected onMount(): void {
    super.onMount();
    // Add event listeners
    if (this.props.closeOnEscape) {
      document.addEventListener('keydown', this.escapeKeyHandler);
    }
    if (this.props.closeOnOutsideClick) {
      document.addEventListener('mousedown', this.outsideClickHandler);
    }
  }

  protected onUnmount(): void {
    super.onUnmount();
    // Remove event listeners
    document.removeEventListener('keydown', this.escapeKeyHandler);
    document.removeEventListener('mousedown', this.outsideClickHandler);
  }

  componentDidUpdate(prevProps: IModalExtendedProps): void {
    const { open } = this.props;
    const { open: prevOpen } = prevProps;

    if (open !== prevOpen) {
      if (open) {
        this.handleOpen();
      } else {
        this.handleClose();
      }
    }
  }

  private handleOpen = (): void => {
    this.safeSetState({
      isAnimating: true,
      animationState: 'entering'
    });

    // Focus management
    setTimeout(() => {
      this.safeSetState({ animationState: 'entered' });
      if (this.modalRef.current) {
        this.modalRef.current.focus();
      }
    }, 50);
  };

  private handleClose = (): void => {
    this.safeSetState({
      isAnimating: true,
      animationState: 'exiting'
    });

    setTimeout(() => {
      this.safeSetState({ animationState: 'exited' });
      if (this.props.onClose) {
        this.props.onClose();
      }
    }, 300);
  };

  private handleEscapeKey = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.props.open) {
      event.preventDefault();
      this.handleClose();
    }
  };

  private handleOutsideClick = (event: MouseEvent): void => {
    if (
      this.props.closeOnOutsideClick &&
      this.props.open &&
      this.modalRef.current &&
      !this.modalRef.current.contains(event.target as Node)
    ) {
      event.preventDefault();
      this.handleClose();
    }
  };

  private renderHeader = (): ReactNode => {
    const { title, showCloseButton, theme } = this.props;

    if (!title && !showCloseButton) return null;

    return (
      <div className={modalHeaderStyles(theme)}>
        {title && <h2 className="modal-title">{title}</h2>}
        {showCloseButton && (
          <button
            className="modal-close-button"
            onClick={this.handleClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        )}
      </div>
    );
  };

  private renderModalContent = (): ReactNode => {
    const { children, theme } = this.props;

    return (
      <div className={modalContentStyles(theme)}>
        {children}
      </div>
    );
  };

  private renderFooter = (): ReactNode => {
    const { footer, actions, theme } = this.props;

    if (!footer && (!actions || actions.length === 0)) return null;

    return (
      <div className={modalFooterStyles(theme)}>
        {actions && actions.length > 0 && (
          <div className="modal-actions">
            {actions.map((action) => (
              <button
                key={action.key}
                className={modalActionStyles(theme, action.variant, action.disabled)}
                onClick={action.onClick}
                disabled={action.disabled}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        )}
        {footer && (
          <div className="modal-footer-content">
            {footer}
          </div>
        )}
      </div>
    );
  };

  protected renderContent(): ReactNode {
    const {
      open,
      size = 'md',
      centered = true,
      showBackdrop = true,
      backdropBlur = 'md',
      className,
      testId = 'modal',
      theme,
      ...rest
    } = this.props;

    const { animationState } = this.state;
    const isVisible = open && (animationState === 'entering' || animationState === 'entered');

    if (!open && animationState === 'exited') return null;

    return (
      <div
        className={cx(createModalOverlayStyles(theme, isVisible, backdropBlur), className)}
        data-testid={testId}
        {...rest}
      >
        <div
          ref={this.modalRef}
          className={cx(createModalContainerStyles(theme, size, centered, isVisible), "modal-container")}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby={this.props.title ? 'modal-title' : undefined}
        >
          {this.renderHeader()}
          {this.renderModalContent()}
          {this.renderFooter()}
        </div>
      </div>
    );
  }
}

export default Modal;
