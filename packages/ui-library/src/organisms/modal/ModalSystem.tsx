/**
 * Modal System Organism - Complete modal system composed of ModalDialog molecule
 * 
 * Composes ModalDialog molecule with multiple modal management, queue handling,
 * and comprehensive modal system functionality.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import ModalDialog from '../../molecules/modal/ModalDialog';
import type { IModalDialogProps } from '../../molecules/modal/ModalDialog';

/**
 * Modal configuration interface
 */
export interface IModalConfig {
  /** Unique identifier */
  key: string;

  /** Modal title */
  title?: ReactNode;

  /** Modal content */
  content: ReactNode;

  /** Modal footer content */
  footer?: ReactNode;

  /** Modal size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

  /** Whether to show close button */
  showCloseButton?: boolean;

  /** Close triggers */
  closeTriggers?: ('overlay' | 'button' | 'escape' | 'all')[];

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
}

/**
 * Modal system props interface
 */
export interface IModalSystemProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Modal queue */
  modals: IModalConfig[];

  /** Maximum number of modals to display */
  maxModals?: number;

  /** Component size */
  size?: ComponentSize;

  /** Whether to show close button on all modals */
  showCloseButton?: boolean;

  /** Whether to show backdrop on all modals */
  showBackdrop?: boolean;

  /** Default backdrop blur */
  backdropBlur?: false | 'sm' | 'md' | 'lg';

  /** Whether modals are centered */
  centered?: boolean;

  /** Whether modals are draggable */
  draggable?: boolean;

  /** Default maximum height */
  maxHeight?: string | number;

  /** Whether content should scroll */
  scrollable?: boolean;

  /** Base z-index value */
  baseZIndex?: number;

  /** Modal stacking behavior */
  stacking?: 'stack' | 'replace' | 'queue';

  /** Add modal handler */
  onAdd?: (modal: IModalConfig) => void;

  /** Remove modal handler */
  onRemove?: (key: string) => void;

  /** Clear all handler */
  onClearAll?: () => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Modal System Component - Organism for complete modal management
 */
class ModalSystem extends PureComponent<IModalSystemProps> {
  /**
   * Convert modal config to modal dialog props
   */
  private modalToDialogProps = (modal: IModalConfig, index: number): IModalDialogProps => {
    const {
      showCloseButton,
      showBackdrop,
      backdropBlur,
      centered,
      draggable,
      maxHeight,
      scrollable,
      baseZIndex = 1000
    } = this.props;

    return {
      visible: true,
      title: modal.title,
      children: modal.content,
      footer: modal.footer,
      size: modal.size,
      showCloseButton: modal.showCloseButton ?? showCloseButton,
      closeTriggers: modal.closeTriggers,
      showBackdrop: modal.showBackdrop ?? showBackdrop,
      backdropBlur: modal.backdropBlur ?? backdropBlur,
      centered: modal.centered ?? centered,
      draggable: modal.draggable ?? draggable,
      maxHeight: modal.maxHeight ?? maxHeight,
      scrollable: modal.scrollable ?? scrollable,
      zIndex: (baseZIndex + index * 10),
      onClose: modal.onClose,
      onOverlayClick: modal.onOverlayClick,
      theme: this.props.theme
    };
  };

  /**
   * Handle modal close
   */
  private handleModalClose = (key: string) => {
    if (this.props.onRemove) {
      this.props.onRemove(key);
    }
  };

  /**
   * Handle overlay click
   */
  private handleOverlayClick = (key: string) => {
    const modal = this.props.modals.find(m => m.key === key);
    if (modal?.onOverlayClick) {
      modal.onOverlayClick();
    } else if (this.props.onRemove) {
      this.props.onRemove(key);
    }
  };

  /**
   * Get visible modals based on stacking behavior
   */
  private getVisibleModals = (): IModalConfig[] => {
    const { modals, maxModals = 3, stacking = 'stack' } = this.props;

    switch (stacking) {
      case 'stack':
        return modals.slice(-maxModals);
      case 'replace':
        return modals.length > 0 ? [modals[modals.length - 1]] : [];
      case 'queue':
        return modals.slice(0, maxModals);
      default:
        return modals.slice(-maxModals);
    }
  };

  /**
   * Create modal system styles
   */
  private createModalSystemStyles = (): string => {
    const { theme, className = '' } = this.props;

    return css`
      .modal-system {
        position: relative;
        
        /* Modal queue indicator */
        .modal-queue-indicator {
          position: fixed;
          top: ${theme.spacing.md};
          left: 50%;
          transform: translateX(-50%);
          background-color: ${theme.colors.background.primary};
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          box-shadow: ${theme.shadows.md};
          z-index: ${this.props.baseZIndex || 999};
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          
          .queue-count {
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
          }
          
          .queue-label {
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.neutral[600]};
          }
        }
        
        /* Modal controls */
        .modal-controls {
          position: fixed;
          bottom: ${theme.spacing.md};
          right: ${theme.spacing.md};
          display: flex;
          gap: ${theme.spacing.sm};
          z-index: ${this.props.baseZIndex || 999};
          
          .control-button {
            background-color: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.sm};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.primary};
            cursor: pointer;
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &:hover {
              background-color: ${theme.colors.background.secondary};
              border-color: ${theme.colors.border.dark};
            }
          }
        }
        
        /* Modal backdrop overlay for multiple modals */
        .multi-modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: ${theme.colors.neutral[900]}40;
          z-index: ${(this.props.baseZIndex || 1000) - 1};
          pointer-events: none;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          .modal-queue-indicator {
            top: ${theme.spacing.sm};
            left: ${theme.spacing.sm};
            right: ${theme.spacing.sm};
            transform: none;
          }
          
          .modal-controls {
            bottom: ${theme.spacing.sm};
            right: ${theme.spacing.sm};
            left: ${theme.spacing.sm};
            justify-content: center;
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      modals,
      maxModals = 3,
      stacking = 'stack',
      className = '',
      testId
    } = this.props;

    const visibleModals = this.getVisibleModals();
    const hasMultipleModals = visibleModals.length > 1;

    return (
      <div
        className={cx('modal-system', this.createModalSystemStyles(), className)}
        data-testid={testId}
      >
        {/* Multiple modal backdrop */}
        {hasMultipleModals && (
          <div className="multi-modal-backdrop" />
        )}

        {/* Modal dialogs */}
        {visibleModals.map((modal, index) => (
          <ModalDialog
            key={modal.key}
            {...this.modalToDialogProps(modal, index)}
            onClose={() => this.handleModalClose(modal.key)}
            onOverlayClick={() => this.handleOverlayClick(modal.key)}
          />
        ))}

        {/* Queue indicator */}
        {modals.length > maxModals && (
          <div className="modal-queue-indicator">
            <span className="queue-count">{modals.length - maxModals}</span>
            <span className="queue-label">more modals</span>
          </div>
        )}

        {/* Modal controls */}
        {modals.length > 1 && (
          <div className="modal-controls">
            <button
              className="control-button"
              onClick={this.props.onClearAll}
            >
              Close All
            </button>
          </div>
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for ModalSystem
 */
const ModalSystemWithRef = forwardRef<HTMLDivElement, IModalSystemProps>(
  (props, ref) => {
    return <ModalSystem {...props} ref={ref as any} />;
  }
);

ModalSystemWithRef.displayName = 'ModalSystem';

export default ModalSystemWithRef;
