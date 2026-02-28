/**
 * Modal Header Atom - Modal header component
 * 
 * Basic modal header component that displays title and close button.
 * Can be used independently or as part of larger modal molecules.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Modal header props interface
 */
export interface IModalHeaderProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Modal title */
  title?: ReactNode;

  /** Whether to show close button */
  showCloseButton?: boolean;

  /** Close button aria label */
  closeAriaLabel?: string;

  /** Custom close icon */
  closeIcon?: ReactNode;

  /** Close handler */
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Modal Header Component - Pure atom for modal headers
 */
class ModalHeader extends PureComponent<IModalHeaderProps> {
  /**
   * Handle close button click
   */
  private handleClose = (event: MouseEvent<HTMLButtonElement>) => {
    if (this.props.onClose) {
      this.props.onClose(event);
    }
  };

  /**
   * Create modal header styles
   */
  private createModalHeaderStyles = (): string => {
    const { theme, className = '' } = this.props;

    return css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${theme.spacing.lg} ${theme.spacing.xl};
      border-bottom: 1px solid ${theme.colors.border.medium};
      background-color: ${theme.colors.background.primary};
      border-radius: ${theme.radius.md} ${theme.radius.md} 0 0;
      
      /* Title */
      .modal-header-title {
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
        margin: 0;
        line-height: ${theme.typography.lineHeight.tight};
      }
      
      /* Close button */
      .modal-header-close {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        background: none;
        border: none;
        border-radius: ${theme.radius.sm};
        color: ${theme.colors.neutral[500]};
        cursor: pointer;
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        
        &:hover {
          background-color: ${theme.colors.background.secondary};
          color: ${theme.colors.text.primary};
        }
        
        &:focus {
          outline: 2px solid ${theme.colors.brand[300]};
          outline-offset: 2px;
        }
        
        &:active {
          transform: scale(0.95);
        }
      }

      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border-bottom-width: 2px;
      }

      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .modal-header-close {
          &:active {
            transform: none;
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      title,
      showCloseButton = true,
      closeAriaLabel = 'Close modal',
      closeIcon,
      className = '',
      testId
    } = this.props;

    return (
      <div
        className={cx('modal-header', this.createModalHeaderStyles(), className)}
        data-testid={testId}
      >
        {title && (
          <h2 className="modal-header-title">
            {title}
          </h2>
        )}

        {showCloseButton && (
          <button
            className="modal-header-close"
            onClick={this.handleClose}
            aria-label={closeAriaLabel}
            type="button"
          >
            {closeIcon || '✕'}
          </button>
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for ModalHeader
 */
const ModalHeaderWithRef = forwardRef<HTMLDivElement, IModalHeaderProps>(
  (props, ref) => {
    return <ModalHeader {...props} ref={ref as any} />;
  }
);

ModalHeaderWithRef.displayName = 'ModalHeader';

export default ModalHeaderWithRef;
