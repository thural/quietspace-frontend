/**
 * Composed Modal Component - Atomic Composition Implementation
 * 
 * Refactored to use smaller atomic components (ModalHeader, ModalContent, ModalFooter)
 * following proper separation of concerns and single responsibility principles.
 * 
 * This demonstrates DRY principle through composition rather than consolidation.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Composition
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, createRef, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import ModalHeader from '../modal/ModalHeader';
import ModalContent from '../modal/ModalContent';
import ModalFooter from '../modal/ModalFooter';
import Button from '../Button';
import {
  createComposedModalContainerStyles,
  createComposedModalOverlayStyles,
  createComposedModalDialogStyles,
  createComposedModalActionsStyles,
  createComposedModalAnimationStyles,
  createComposedModalResponsiveStyles
} from './Modal.composed.styles';

/**
 * Modal size options
 */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Modal position options
 */
export type ModalPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

/**
 * Modal animation state
 */
export type ModalAnimationState = 'entering' | 'entered' | 'exiting' | 'exited';

/**
 * Modal action interface
 */
export interface IModalAction {
  /** Action key */
  key: string;
  /** Action label */
  label: string;
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Whether action is disabled */
  disabled?: boolean;
  /** Action icon */
  icon?: ReactNode;
  /** Click handler */
  onClick: () => void;
}

/**
 * Composed Modal component props interface
 */
export interface IComposedModalProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Whether modal is open */
  open?: boolean;

  /** Whether modal is open (alias for open) */
  isOpen?: boolean;

  /** Modal title */
  title?: ReactNode;

  /** Modal content */
  children: ReactNode;

  /** Modal footer content */
  footer?: ReactNode;

  /** Modal actions */
  actions?: IModalAction[];

  /** Modal size */
  size?: ModalSize;

  /** Modal position */
  position?: ModalPosition;

  /** Whether to show overlay */
  showOverlay?: boolean;

  /** Whether to show backdrop blur */
  backdropBlur?: boolean | 'sm' | 'md' | 'lg';

  /** Whether to close on overlay click */
  closeOnOverlayClick?: boolean;

  /** Whether to close on outside click */
  closeOnOutsideClick?: boolean;

  /** Whether to close on escape key */
  closeOnEscape?: boolean;

  /** Whether to show close button */
  showCloseButton?: boolean;

  /** Custom close icon */
  closeIcon?: ReactNode;

  /** Close button aria label */
  closeAriaLabel?: string;

  /** Whether modal is centered */
  centered?: boolean;

  /** Modal z-index */
  zIndex?: number;

  /** Animation duration */
  animationDuration?: string;

  /** Close handler */
  onClose?: () => void;

  /** Open handler */
  onOpen?: () => void;

  /** Animation state change handler */
  onAnimationStateChange?: (state: ModalAnimationState) => void;

  /** Theme tokens */
  theme: ThemeTokens;

  /** Forwarded ref */
  forwardedRef?: RefObject<HTMLDivElement>;
}

/**
 * Composed Modal Component State
 */
interface IComposedModalState {
  /** Animation state */
  animationState: ModalAnimationState;
  /** Whether portal is mounted */
  portalMounted: boolean;
}

/**
 * Composed Modal Component - Forward Ref Wrapper
 */
const ComposedModal = forwardRef<HTMLDivElement, IComposedModalProps>(
  (props, ref) => {
    return <ComposedModalComponent {...props} forwardedRef={ref as RefObject<HTMLDivElement>} />;
  }
);

/**
 * Composed Modal Component Class
 * 
 * Demonstrates atomic composition by using smaller ModalHeader, ModalContent,
 * and ModalFooter components instead of implementing everything in one large component.
 */
class ComposedModalComponent extends PureComponent<IComposedModalProps, IComposedModalState> {
  static displayName = 'ComposedModal';

  static defaultProps: Partial<IComposedModalProps> = {
    open: false,
    isOpen: false,
    size: 'md',
    position: 'center',
    showOverlay: true,
    backdropBlur: false,
    closeOnOverlayClick: true,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    showCloseButton: true,
    centered: true,
    zIndex: 1000,
    animationDuration: '300ms'
  };

  private modalRef = createRef<HTMLDivElement>();
  private overlayRef = createRef<HTMLDivElement>();
  private escapeKeyBound = false;

  constructor(props: IComposedModalProps) {
    super(props);
    this.state = {
      animationState: 'exited',
      portalMounted: false
    };
  }

  /**
   * Component did mount
   */
  public componentDidMount(): void {
    this.bindEscapeKey();
    if (this.isOpen()) {
      this.openModal();
    }
  }

  /**
   * Component did update
   */
  public componentDidUpdate(prevProps: IComposedModalProps): void {
    const wasOpen = prevProps.open || prevProps.isOpen;
    const isNowOpen = this.isOpen();

    if (!wasOpen && isNowOpen) {
      this.openModal();
    } else if (wasOpen && !isNowOpen) {
      this.closeModal();
    }
  }

  /**
   * Component will unmount
   */
  public componentWillUnmount(): void {
    this.unbindEscapeKey();
  }

  /**
   * Check if modal is open
   */
  private isOpen = (): boolean => {
    return !!(this.props.open || this.props.isOpen);
  };

  /**
   * Open modal
   */
  private openModal = (): void => {
    this.setState({ portalMounted: true });

    // Small delay to ensure portal is mounted before animation
    setTimeout(() => {
      this.setState({ animationState: 'entering' });

      setTimeout(() => {
        this.setState({ animationState: 'entered' });
        this.props.onOpen?.();
        this.props.onAnimationStateChange?.('entered');
      }, 50);
    }, 10);
  };

  /**
   * Close modal
   */
  private closeModal = (): void => {
    this.setState({ animationState: 'exiting' });
    this.props.onAnimationStateChange?.('exiting');

    setTimeout(() => {
      this.setState({
        animationState: 'exited',
        portalMounted: false
      });
      this.props.onClose?.();
      this.props.onAnimationStateChange?.('exited');
    }, 300);
  };

  /**
   * Bind escape key
   */
  private bindEscapeKey = (): void => {
    if (!this.escapeKeyBound && this.props.closeOnEscape) {
      document.addEventListener('keydown', this.handleEscapeKey);
      this.escapeKeyBound = true;
    }
  };

  /**
   * Unbind escape key
   */
  private unbindEscapeKey = (): void => {
    if (this.escapeKeyBound) {
      document.removeEventListener('keydown', this.handleEscapeKey);
      this.escapeKeyBound = false;
    }
  };

  /**
   * Handle escape key
   */
  private handleEscapeKey = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.isOpen()) {
      event.preventDefault();
      this.closeModal();
    }
  };

  /**
   * Handle overlay click
   */
  private handleOverlayClick = (event: MouseEvent<HTMLDivElement>): void => {
    if (this.props.closeOnOverlayClick && event.target === this.overlayRef.current) {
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
   * Render actions as buttons
   */
  private renderActions = (): ReactNode => {
    const { actions, theme } = this.props;

    if (!actions || actions.length === 0) {
      return null;
    }

    return (
      <div className={createComposedModalActionsStyles(theme)}>
        {actions.map((action) =>
          <Button
            key={action.key}
            variant={action.variant || 'secondary'}
            disabled={action.disabled}
            onClick={action.onClick}
            theme={theme}
          >
            {action.icon}
            {action.label}
          </Button>
        )}
      </div>
    );
  };

  /**
   * Render component
   */
  public render(): ReactNode {
    const {
      title,
      children,
      footer,
      actions,
      showCloseButton,
      closeIcon,
      closeAriaLabel,
      className = '',
      testId = 'modal',
      forwardedRef,
      theme
    } = this.props;

    if (!this.state.portalMounted) {
      return null;
    }

    return (
      <div
        ref={forwardedRef}
        className={cx('composed-modal', className, createComposedModalContainerStyles(theme, this.props.size, this.props.position, this.props.zIndex))}
        data-testid={testId}
      >
        <div
          key="overlay"
          ref={this.overlayRef}
          className={createComposedModalOverlayStyles(theme, this.props.backdropBlur)}
          onClick={this.handleOverlayClick}
        />

        <div
          key="dialog"
          ref={this.modalRef}
          className={createComposedModalDialogStyles(theme)}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? 'modal-title' : undefined}
        >
          {/* Modal Header Atom */}
          {title && (
            <ModalHeader
              key="header"
              title={title}
              showCloseButton={showCloseButton}
              closeIcon={closeIcon}
              closeAriaLabel={closeAriaLabel}
              onClose={this.handleCloseClick}
              theme={theme}
            />
          )}

          {/* Modal Content Atom */}
          <ModalContent
            key="content"
            children={children}
            padding="lg"
            scrollable={true}
            theme={theme}
          />

          {/* Modal Footer Atom */}
          {(footer || actions) && (
            <ModalFooter
              key="footer"
              padding="lg"
              showBorder={true}
              align="right"
              theme={theme}
            >
              {footer}
              {this.renderActions()}
            </ModalFooter>
          )}
        </div>
      </div>
    );
  }
}

// Set display name for forwardRef wrapper
ComposedModal.displayName = 'ComposedModal';

export default ComposedModal;
export { ComposedModalComponent as Modal };
