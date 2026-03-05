/**
 * Interactive Modal Component
 * 
 * Revolutionary atomic component with single responsibility for interactive modal display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveModalProps } from './interfaces/IModal.interactive';

/**
 * Interactive Modal Component State
 */
interface IInteractiveModalState extends IBaseComponentState {
    /** Whether modal is currently open */
    isOpen?: boolean;
    
    /** Whether modal is closing (for animation) */
    isClosing?: boolean;
    
    /** Whether backdrop is being hovered */
    isBackdropHovered?: boolean;
}

/**
 * Interactive Modal Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (isOpen, isClosing, isBackdropHovered)
 * - Has side effects (event handling, animations, keyboard listeners)
 * - Follows proper base class component decision logic
 */
export class InteractiveModal extends BaseClassComponent<IInteractiveModalProps, IInteractiveModalState> {
  static displayName = 'InteractiveModal';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveModalState> {
    return {
      isOpen: false,
      isClosing: false,
      isBackdropHovered: false,
    };
  }

  /**
   * Handle modal open
   */
  private handleOpen = () => {
    this.safeSetState({ isOpen: true, isClosing: false });
    this.props.onOpen?.();
  };

  /**
   * Handle modal close
   */
  private handleClose = () => {
    this.safeSetState({ isClosing: true });
    
    // Trigger close animation
    setTimeout(() => {
      this.safeSetState({ isOpen: false, isClosing: false });
      this.props.onClose?.();
    }, 200);
  };

  /**
   * Handle backdrop click
   */
  private handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const { backdropClosable = true } = this.props;
    
    if (backdropClosable) {
      this.handleClose();
    }
    
    this.props.onBackdropClick?.(event);
  };

  /**
   * Handle escape key press
   */
  private handleEscapeKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { escapeClosable = true } = this.props;
    
    if (escapeClosable && event.key === 'Escape') {
      this.handleClose();
    }
    
    this.props.onEscapeKey?.(event);
  };

  /**
   * Handle backdrop hover
   */
  private handleBackdropHover = (hovered: boolean) => {
    this.safeSetState({ isBackdropHovered: hovered });
  };

  /**
   * Setup keyboard listeners
   */
  protected onMount(): void {
    document.addEventListener('keydown', this.handleGlobalKeyDown);
  }

  /**
   * Cleanup keyboard listeners
   */
  protected onUnmount(): void {
    document.removeEventListener('keydown', this.handleGlobalKeyDown);
  }

  /**
   * Handle global keyboard events
   */
  private handleGlobalKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      this.handleEscapeKey(event as any);
    }
  };

  /**
   * Render interactive modal content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      modalVariant = 'default',
      modalSize = 'md',
      modalPosition = 'center',
      title,
      subtitle,
      footer,
      header,
      closable = true,
      backdrop = true,
      open = false,
      className,
      testId
    } = this.props;

    const { isOpen, isClosing, isBackdropHovered } = this.state;

    // If modal is not open and not closing, render nothing
    if (!isOpen && !isClosing) {
      return null;
    }

    // Build modal classes based on props and state
    const modalClasses = [
      'modal',
      `modal-${modalVariant}`,
      `modal-${modalSize}`,
      `modal-${modalPosition}`,
      isOpen && 'modal-open',
      isClosing && 'modal-closing',
      className
    ].filter(Boolean).join(' ');

    // Build backdrop classes
    const backdropClasses = [
      'modal-backdrop',
      `modal-backdrop-${modalVariant}`,
      isOpen && 'modal-backdrop-open',
      isClosing && 'modal-backdrop-closing',
      isBackdropHovered && 'modal-backdrop-hovered'
    ].filter(Boolean).join(' ');

    // Build content classes
    const contentClasses = [
      'modal-content',
      `modal-content-${modalVariant}`,
      `modal-content-${modalSize}`,
      isOpen && 'modal-content-open',
      isClosing && 'modal-content-closing'
    ].filter(Boolean).join(' ');

    // Render header if provided
    const renderHeader = () => {
      if (header) return header;
      
      if (title || subtitle) {
        return (
          <div className="modal-header">
            <div className="modal-header-content">
              {title && <div className="modal-title">{title}</div>}
              {subtitle && <div className="modal-subtitle">{subtitle}</div>}
            </div>
            {closable && (
              <button 
                className="modal-close" 
                aria-label="Close modal"
                onClick={this.handleClose}
              >
                ×
              </button>
            )}
          </div>
        );
      }
      
      return null;
    };

    // Render footer if provided
    const renderFooter = () => {
      if (!footer) return null;
      return <div className="modal-footer">{footer}</div>;
    };

    // Render backdrop
    const renderBackdrop = () => {
      if (!backdrop) return null;
      return (
        <div 
          className={backdropClasses}
          onClick={this.handleBackdropClick}
          onMouseEnter={() => this.handleBackdropHover(true)}
          onMouseLeave={() => this.handleBackdropHover(false)}
        />
      );
    };

    return (
      <div className="modal-portal">
        {renderBackdrop()}
        <div 
          data-testid={testId || 'interactive-modal'} 
          className={modalClasses}
          role="dialog"
          aria-modal="true"
          onKeyDown={this.handleEscapeKey}
          {...this.getAriaProps()}
        >
          <div className={contentClasses}>
            {renderHeader()}
            {children && <div className="modal-body">{children}</div>}
            {renderFooter()}
          </div>
        </div>
      </div>
    );
  }
}

export default InteractiveModal;
