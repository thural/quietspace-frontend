/**
 * Modal Organism - Enterprise Modal Component
 * 
 * Refactored from Modal.unified.tsx to use molecular composition with ModalDialog molecule
 * and modal atoms (ModalHeader, ModalContent, ModalFooter, Overlay).
 * 
 * Features comprehensive modal functionality with:
 * - Multiple sizes and positions
 * - Overlay and backdrop blur effects
 * - Keyboard navigation and accessibility
 * - Animation states and transitions
 * - Focus management and trapping
 * - Multiple close triggers
 * - Custom actions and footer content
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import React, { PureComponent, ReactNode, KeyboardEvent, MouseEvent } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getShadow } from '../../utils/utils';
import ModalDialog from '../../molecules/modal/ModalDialog';
import type { IModalDialogProps } from '../../molecules/modal/ModalDialog';

import type { IModalProps, IModalState, IModalAction, ModalSize, ModalPosition, ModalAnimationState } from './interfaces/IModal';

/**
 * Modal Organism - Enterprise modal component using molecular composition
 */
class Modal extends PureComponent<IModalProps, IModalState> {
  private modalRef = React.createRef<HTMLDivElement>();
  private lastActiveElement: Element | null = null;

  constructor(props: IModalProps) {
    super(props);
    this.state = {
      animationState: 'exited',
      isMounted: false,
      wasOpen: false
    };
  }

  /**
   * Component did mount
   */
  componentDidMount(): void {
    this.setState({ isMounted: true });
    if (this.isOpen()) {
      this.handleOpen();
    }
  }

  /**
   * Component did update
   */
  componentDidUpdate(prevProps: IModalProps): void {
    const wasOpen = this.isOpen(prevProps);
    const isOpen = this.isOpen(this.props);

    if (!wasOpen && isOpen) {
      this.handleOpen();
    } else if (wasOpen && !isOpen) {
      this.handleClose();
    }

    this.setState({ wasOpen: isOpen });
  }

  /**
   * Component will unmount
   */
  componentWillUnmount(): void {
    if (this.isOpen(this.props)) {
      this.restoreFocus();
    }
  }

  /**
   * Get whether modal is open
   */
  private isOpen = (props: IModalProps = this.props): boolean => {
    return !!(props.open ?? props.isOpen);
  };

  /**
   * Handle modal open
   */
  private handleOpen = (): void => {
    this.saveFocus();
    this.setAnimationState('entering');
    this.props.onOpen?.();

    // Trigger entered state after animation
    setTimeout(() => {
      this.setAnimationState('entered');
    }, 50);
  };

  /**
   * Handle modal close
   */
  private handleClose = async (): Promise<void> => {
    const canClose = await this.props.onBeforeClose?.();
    if (canClose === false) return;

    this.setAnimationState('exiting');

    // Trigger exited state after animation
    setTimeout(() => {
      this.setAnimationState('exited');
      this.restoreFocus();
      this.props.onClose?.();
      this.props.onAfterClose?.();
    }, 200);
  };

  /**
   * Set animation state
   */
  private setAnimationState = (state: ModalAnimationState): void => {
    this.setState({ animationState: state });
    this.props.onAnimationStateChange?.(state);
  };

  /**
   * Save currently focused element
   */
  private saveFocus = (): void => {
    this.lastActiveElement = document.activeElement;
  };

  /**
   * Restore focus to previously focused element
   */
  private restoreFocus = (): void => {
    if (this.lastActiveElement && 'focus' in this.lastActiveElement) {
      (this.lastActiveElement as HTMLElement).focus();
    }
  };

  /**
   * Handle keyboard events
   */
  private handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.props.closeOnEscape !== false) {
      this.handleClose();
    }
  };

  /**
   * Handle overlay click
   */
  private handleOverlayClick = (): void => {
    if (this.props.closeOnOverlayClick !== false) {
      this.handleClose();
    }
  };

  /**
   * Render modal actions
   */
  private renderActions = (): ReactNode => {
    const { actions = [], theme } = this.props;

    if (actions.length === 0) return null;

    return (
      <div
        style={{
          display: 'flex',
          gap: theme ? getSpacing(theme, 'sm') : '0.5rem',
          justifyContent: 'flex-end',
          marginTop: theme ? getSpacing(theme, 'md') : '1rem'
        }}
      >
        {actions.map((action) => (
          <button
            key={action.key}
            type="button"
            disabled={action.disabled}
            onClick={action.onClick}
            style={{
              padding: theme ? `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}` : '0.5rem 1rem',
              borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
              border: 'none',
              backgroundColor: this.getActionButtonColor(action.variant, theme || undefined),
              color: action.variant === 'primary' ? (theme ? getColor(theme, 'neutral.white') : '#ffffff') : (theme ? getColor(theme, 'text.primary') : '#1a1a1a'),
              fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
              fontWeight: theme ? getTypography(theme, 'fontWeight.medium') : '500',
              cursor: action.disabled ? 'not-allowed' : 'pointer',
              opacity: action.disabled ? 0.6 : 1,
              transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out',
              display: 'flex',
              alignItems: 'center',
              gap: theme ? getSpacing(theme, 'xs') : '0.25rem'
            }}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Get action button color based on variant
   */
  private getActionButtonColor = (variant?: string, theme?: ThemeTokens): string => {
    if (!theme) return '#e0e0e0';

    switch (variant) {
      case 'primary':
        return getColor(theme, 'primary.500');
      case 'danger':
        return getColor(theme, 'error.500');
      case 'secondary':
      default:
        return getColor(theme, 'neutral.200');
    }
  };

  /**
   * Render component
   */
  render(): ReactNode {
    const {
      children,
      title,
      footer,
      actions,
      size = 'md',
      position = 'center',
      showOverlay = true,
      backdropBlur = false,
      showCloseButton = true,
      closeAriaLabel = 'Close modal',
      closeIcon,
      draggable = false,
      resizable = false,
      zIndex,
      className,
      theme,
      testId
    } = this.props;

    const { animationState, isMounted } = this.state;
    const isOpen = this.isOpen();

    // Don't render if not mounted and not open
    if (!isMounted && !isOpen) return null;

    // Don't render modal content if exited
    if (animationState === 'exited' && !isOpen) return null;

    return (
      <ModalDialog
        visible={isOpen}
        title={title}
        size={size}
        position={position}
        showOverlay={showOverlay}
        backdropBlur={backdropBlur ? (backdropBlur === true ? 'md' : backdropBlur) : undefined}
        closeOnOverlayClick={this.props.closeOnOverlayClick}
        closeOnEscape={this.props.closeOnEscape}
        showCloseButton={showCloseButton}
        closeAriaLabel={closeAriaLabel}
        closeIcon={closeIcon}
        draggable={draggable}
        resizable={resizable}
        animationState={animationState}
        className={className}
        theme={theme || undefined}
        onOverlayClick={this.handleOverlayClick}
        onClose={this.handleClose}
        onKeyDown={this.handleKeyDown}
        testId={testId}
      >
        {children}
        {actions && this.renderActions()}
        {footer}
      </ModalDialog>
    );
  }
}

export default Modal;
