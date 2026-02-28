/**
 * Modal Organism - Complete modal implementation using atomic design
 *
 * Composes modal atoms and molecules into a complete modal system
 * with backdrop, animations, focus management, and accessibility features.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Refactored
 */

import * as React from 'react';
import { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { createPortal } from 'react-dom';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

// Import modal atoms and molecules
import ModalDialog from '../../molecules/modal/ModalDialog';

/**
 * Modal size options
 */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Modal position options
 */
export type ModalPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

/**
 * Modal organism props interface
 */
export interface IModalProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Whether modal is open */
  open?: boolean;

  /** Modal title */
  title?: ReactNode;

  /** Modal content */
  children: ReactNode;

  /** Modal footer content */
  footer?: ReactNode;

  /** Modal size */
  size?: ModalSize;

  /** Modal position */
  position?: ModalPosition;

  /** Whether to show backdrop */
  showBackdrop?: boolean;

  /** Whether to close on backdrop click */
  closeOnBackdropClick?: boolean;

  /** Whether to close on escape key */
  closeOnEscape?: boolean;

  /** Whether to show close button */
  showCloseButton?: boolean;

  /** Close button label */
  closeButtonLabel?: string;

  /** Component size */
  componentSize?: ComponentSize;

  /** Custom modal class */
  modalClassName?: string;

  /** Backdrop class name */
  backdropClassName?: string;

  /** Close handler */
  onClose?: () => void;

  /** Open handler */
  onOpen?: () => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Modal organism state interface
 */
export interface IModalState {
  /** Whether modal is mounted (for animations) */
  isMounted: boolean;

  /** Whether modal is visible */
  isVisible: boolean;

  /** Previously focused element for focus restoration */
  previouslyFocusedElement: Element | null;
}

/**
 * Modal Organism - Complete modal implementation using atomic design
 */
class Modal extends PureComponent<IModalProps, IModalState> {
  private modalRef: RefObject<HTMLDivElement | null> = createRef();
  private previouslyFocusedElement: Element | null = null;

  constructor(props: IModalProps) {
    super(props);

    this.state = {
      isMounted: false,
      isVisible: false,
      previouslyFocusedElement: null
    };
  }

  componentDidMount() {
    // Set up event listeners
    document.addEventListener('keydown', this.handleKeyDown);

    // Handle initial open state
    if (this.props.open) {
      this.openModal();
    }
  }

  componentDidUpdate(prevProps: IModalProps) {
    // Handle open/close state changes
    if (prevProps.open !== this.props.open) {
      if (this.props.open) {
        this.openModal();
      } else {
        this.closeModal();
      }
    }
  }

  componentWillUnmount() {
    // Clean up event listeners
    document.removeEventListener('keydown', this.handleKeyDown);

    // Restore focus if needed
    this.restoreFocus();
  }

  /**
   * Open the modal
   */
  private openModal = () => {
    // Store currently focused element
    this.previouslyFocusedElement = document.activeElement;

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    this.setState({
      isMounted: true,
      isVisible: true,
      previouslyFocusedElement: this.previouslyFocusedElement
    });

    // Focus the modal after a short delay to allow rendering
    setTimeout(() => {
      this.focusModal();
    }, 100);

    if (this.props.onOpen) {
      this.props.onOpen();
    }
  };

  /**
   * Close the modal
   */
  private closeModal = () => {
    // Restore body scroll
    document.body.style.overflow = '';

    this.setState({
      isVisible: false
    });

    // Unmount after animation completes
    setTimeout(() => {
      this.setState({
        isMounted: false
      });
      this.restoreFocus();
    }, 300); // Match animation duration

    if (this.props.onClose) {
      this.props.onClose();
    }
  };

  /**
   * Focus the modal dialog
   */
  private focusModal = () => {
    if (this.modalRef.current) {
      this.modalRef.current.focus();
    }
  };

  /**
   * Restore focus to previously focused element
   */
  private restoreFocus = () => {
    if (this.previouslyFocusedElement && 'focus' in this.previouslyFocusedElement) {
      (this.previouslyFocusedElement as HTMLElement).focus();
    }
  };

  /**
   * Handle key down events
   */
  private handleKeyDown = (event: KeyboardEvent) => {
    if (!this.props.open || !this.state.isVisible) return;

    if (event.key === 'Escape' && this.props.closeOnEscape) {
      this.closeModal();
    }
  };

  /**
   * Handle backdrop click
   */
  private handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && this.props.closeOnBackdropClick) {
      this.closeModal();
    }
  };

  /**
   * Handle modal close (from close button or other internal triggers)
   */
  private handleModalClose = () => {
    this.closeModal();
  };

  /**
   * Create modal container styles
   */
  private createModalContainerStyles = (): string => {
    const { theme, position = 'center' } = this.props;
    const { isVisible } = this.state;

    return css`
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1000;
      display: flex;
      opacity: ${isVisible ? 1 : 0};
      transition: opacity 0.3s ease-in-out;

      /* Position variations */
      ${position === 'center' && css`
        align-items: center;
        justify-content: center;
      `}

      ${position === 'top' && css`
        align-items: flex-start;
        justify-content: center;
        padding-top: 2rem;
      `}

      ${position === 'bottom' && css`
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 2rem;
      `}

      ${position === 'left' && css`
        align-items: center;
        justify-content: flex-start;
        padding-left: 2rem;
      `}

      ${position === 'right' && css`
        align-items: center;
        justify-content: flex-end;
        padding-right: 2rem;
      `}
    `;
  };

  /**
   * Create backdrop styles
   */
  private createBackdropStyles = (): string => {
    const { theme, showBackdrop = true } = this.props;
    const { isVisible } = this.state;

    return css`
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: ${showBackdrop ? 'rgba(0, 0, 0, 0.5)' : 'transparent'};
      opacity: ${isVisible ? 1 : 0};
      transition: opacity 0.3s ease-in-out;
    `;
  };

  /**
   * Create modal styles
   */
  private createModalStyles = (): string => {
    const { theme, size = 'md' } = this.props;
    const { isVisible } = this.state;

    return css`
      position: relative;
      z-index: 1001;
      transform: ${isVisible ? 'scale(1)' : 'scale(0.95)'};
      transition: transform 0.3s ease-in-out;
      outline: none;

      /* Size variations */
      ${size === 'xs' && css`
        max-width: 300px;
      `}

      ${size === 'sm' && css`
        max-width: 400px;
      `}

      ${size === 'md' && css`
        max-width: 600px;
      `}

      ${size === 'lg' && css`
        max-width: 800px;
      `}

      ${size === 'xl' && css`
        max-width: 1000px;
      `}

      ${size === 'full' && css`
        max-width: 95vw;
        max-height: 95vh;
      `}
    `;
  };

  public override render(): ReactNode {
    const {
      open,
      title,
      children,
      footer,
      size = 'md',
      componentSize,
      showCloseButton = true,
      closeButtonLabel = 'Close modal',
      modalClassName = '',
      backdropClassName = '',
      className = '',
      testId
    } = this.props;

    const { isMounted } = this.state;

    // Don't render if not open and not mounted
    if (!open && !isMounted) {
      return null;
    }

    const modalContent = (
      <div
        ref={this.modalRef}
        className={cx('modal-container', this.createModalContainerStyles(), className)}
        data-testid={testId}
        tabIndex={-1}
        role="presentation"
      >
        <div
          className={cx('modal-backdrop', this.createBackdropStyles(), backdropClassName)}
          onClick={this.handleBackdropClick}
          aria-hidden="true"
        />

        <div
          className={cx('modal', this.createModalStyles(), modalClassName)}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? 'modal-title' : undefined}
        >
          <ModalDialog
            title={title}
            showCloseButton={showCloseButton}
            footer={footer}
            size={componentSize || size}
            onClose={this.handleModalClose}
            theme={this.props.theme}
          >
            {children}
          </ModalDialog>
        </div>
      </div>
    );

    // Use portal to render at document body level
    return createPortal(modalContent, document.body);
  }
}

export default Modal;
