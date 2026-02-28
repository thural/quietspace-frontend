/**
 * Modal Dialog Molecule - Complete modal dialog composed of modal atoms
 * 
 * Composes ModalHeader, ModalContent, and ModalFooter atoms with
 * Overlay atom to create a complete modal dialog experience.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, KeyboardEvent, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Overlay from '../../atoms/overlay/Overlay';
import ModalHeader from '../../atoms/modal/ModalHeader';
import ModalContent from '../../atoms/modal/ModalContent';
import ModalFooter from '../../atoms/modal/ModalFooter';

/**
 * Modal size options
 */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Modal close trigger options
 */
export type CloseTrigger = 'overlay' | 'button' | 'escape' | 'all';

/**
 * Modal dialog props interface
 */
export interface IModalDialogProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Whether modal is visible */
  visible?: boolean;
  
  /** Modal title */
  title?: ReactNode;
  
  /** Modal content */
  children?: ReactNode;
  
  /** Modal footer content */
  footer?: ReactNode;
  
  /** Modal size */
  size?: ModalSize;
  
  /** Whether to show close button */
  showCloseButton?: boolean;
  
  /** Close triggers */
  closeTriggers?: CloseTrigger[];
  
  /** Whether to show backdrop */
  showBackdrop?: boolean;
  
  /** Backdrop blur effect */
  backdropBlur?: false | 'sm' | 'md' | 'lg';
  
  /** Whether modal is centered */
  centered?: boolean;
  
  /** Whether modal can be dragged */
  draggable?: boolean;
  
  /** Maximum height */
  maxHeight?: string | number;
  
  /** Whether content should scroll */
  scrollable?: boolean;
  
  /** Z-index value */
  zIndex?: number;
  
  /** Close handler */
  onClose?: () => void;
  
  /** Overlay click handler */
  onOverlayClick?: () => void;
  
  /** Key down handler */
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Modal Dialog Component - Molecule for complete modals
 */
class ModalDialog extends PureComponent<IModalDialogProps> {
  private modalRef = React.createRef<HTMLDivElement>();

  /**
   * Handle overlay click
   */
  private handleOverlayClick = () => {
    const { closeTriggers = ['overlay', 'button', 'escape'], onOverlayClick, onClose } = this.props;
    
    if (closeTriggers.includes('overlay')) {
      if (onOverlayClick) {
        onOverlayClick();
      } else if (onClose) {
        onClose();
      }
    }
  };

  /**
   * Handle close button click
   */
  private handleClose = () => {
    const { closeTriggers = ['overlay', 'button', 'escape'], onClose } = this.props;
    
    if (closeTriggers.includes('button') && onClose) {
      onClose();
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { closeTriggers = ['overlay', 'button', 'escape'], onKeyDown, onClose } = this.props;
    
    if (onKeyDown) {
      onKeyDown(event);
    }
    
    // Handle escape key
    if (event.key === 'Escape' && closeTriggers.includes('escape') && onClose) {
      event.preventDefault();
      onClose();
    }
    
    // Handle tab key for focus trapping
    if (event.key === 'Tab') {
      this.handleTabKey(event);
    }
  };

  /**
   * Handle tab key for focus trapping
   */
  private handleTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const modal = this.modalRef.current;
    if (!modal) return;
    
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
    
    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  };

  /**
   * Get modal size styles
   */
  private getModalSizeStyles = (): string => {
    const { theme, size = 'md' } = this.props;

    const sizeMap = {
      xs: css`
        width: 90%;
        max-width: 300px;
      `,
      sm: css`
        width: 90%;
        max-width: 400px;
      `,
      md: css`
        width: 90%;
        max-width: 600px;
      `,
      lg: css`
        width: 90%;
        max-width: 800px;
      `,
      xl: css`
        width: 90%;
        max-width: 1000px;
      `,
      full: css`
        width: 95%;
        max-width: none;
        height: 95%;
      `
    };

    return sizeMap[size] || sizeMap.md;
  };

  /**
   * Create modal dialog styles
   */
  private createModalDialogStyles = (): string => {
    const { theme, visible = true, centered = false, scrollable = false, maxHeight, zIndex = 1000, className = '' } = this.props;

    return css`
      .modal-dialog {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        display: ${visible ? 'flex' : 'none'};
        align-items: ${centered ? 'center' : 'flex-start'};
        justify-content: center;
        padding: ${theme.spacing.lg};
        z-index: ${zIndex};
        opacity: ${visible ? 1 : 0};
        visibility: ${visible ? 'visible' : 'hidden'};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        ${!centered && css`
          padding-top: 10vh;
        `}
        
        /* Modal container */
        .modal-container {
          ${this.getModalSizeStyles()}
          background-color: ${theme.colors.background.primary};
          border-radius: ${theme.radius.lg};
          box-shadow: ${theme.shadows.xl};
          display: flex;
          flex-direction: column;
          max-height: ${maxHeight ? (typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight) : '90vh'};
          transform: ${visible ? 'scale(1)' : 'scale(0.95)'};
          transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
          
          ${!visible && css`
            transform: scale(0.95);
            opacity: 0;
          `}
        }
        
        /* Modal content area */
        .modal-content-wrapper {
          flex: 1;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        
        /* Focus trap */
        &:focus {
          outline: none;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          padding: ${theme.spacing.md};
          
          .modal-container {
            width: 100%;
            max-width: none;
            margin: 0;
            border-radius: ${theme.radius.lg} ${theme.radius.lg} 0 0;
          }
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
          
          .modal-container {
            transform: none;
            transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
          }
        }
      }
    `;
  };

  public override componentDidMount(): void {
    const { visible } = this.props;
    
    if (visible && this.modalRef.current) {
      // Focus first focusable element when modal opens
      const focusableElements = this.modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length > 0) {
        (focusableElements[0] as HTMLElement).focus();
      }
    }
  }

  public override componentDidUpdate(prevProps: IModalDialogProps): void {
    const { visible } = this.props;
    
    if (visible && !prevProps.visible && this.modalRef.current) {
      // Focus first focusable element when modal opens
      const focusableElements = this.modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length > 0) {
        (focusableElements[0] as HTMLElement).focus();
      }
    }
  }

  public override render(): ReactNode {
    const { 
      visible = false,
      title, 
      children, 
      footer,
      size = 'md',
      showCloseButton = true,
      closeTriggers = ['overlay', 'button', 'escape'],
      showBackdrop = true,
      backdropBlur = false,
      centered = false,
      scrollable = false,
      maxHeight,
      zIndex = 1000,
      className = '', 
      testId 
    } = this.props;

    return (
      <>
        {/* Backdrop overlay */}
        {showBackdrop && (
          <Overlay
            visible={visible}
            blur={backdropBlur}
            zIndex={zIndex - 1}
            onClick={this.handleOverlayClick}
            theme={this.props.theme}
          />
        )}
        
        {/* Modal dialog */}
        <div
          ref={this.modalRef}
          className={cx('modal-dialog', this.createModalDialogStyles(), className)}
          data-testid={testId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? 'modal-title' : undefined}
          onKeyDown={this.handleKeyDown}
          tabIndex={-1}
        >
          <div className="modal-container">
            {/* Modal header */}
            {(title || showCloseButton) && (
              <ModalHeader
                title={title}
                showCloseButton={showCloseButton && closeTriggers.includes('button')}
                onClose={this.handleClose}
                theme={this.props.theme}
              />
            )}
            
            {/* Modal content */}
            <div className="modal-content-wrapper">
              {children && (
                <ModalContent
                  scrollable={scrollable}
                  maxHeight={maxHeight}
                  theme={this.props.theme}
                >
                  {children}
                </ModalContent>
              )}
            </div>
            
            {/* Modal footer */}
            {footer && (
              <ModalFooter
                theme={this.props.theme}
              >
                {footer}
              </ModalFooter>
            )}
          </div>
        </div>
      </>
    );
  }
}

/**
 * Forward ref wrapper for ModalDialog
 */
const ModalDialogWithRef = forwardRef<HTMLDivElement, IModalDialogProps>(
  (props, ref) => {
    return <ModalDialog {...props} ref={ref as any} />;
  }
);

ModalDialogWithRef.displayName = 'ModalDialog';

export default ModalDialogWithRef;
