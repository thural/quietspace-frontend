/**
 * Modal Footer Atom - Modal footer component
 * 
 * Basic modal footer component that displays action buttons.
 * Can be used independently or as part of larger modal molecules.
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

/**
 * Modal footer props interface
 */
export interface IModalFooterProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Footer content */
  children?: ReactNode;
  
  /** Footer padding */
  padding?: ComponentSize | 'none';
  
  /** Whether to show border */
  showBorder?: boolean;
  
  /** Footer alignment */
  align?: 'left' | 'center' | 'right' | 'space-between';
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Modal Footer Component - Pure atom for modal footers
 */
class ModalFooter extends PureComponent<IModalFooterProps> {
  /**
   * Get padding value
   */
  private getPaddingValue = (): string => {
    const { theme, padding = 'lg' } = this.props;
    
    if (padding === 'none') return '0';
    
    const paddingMap = {
      xs: theme.spacing.sm,
      sm: theme.spacing.md,
      md: theme.spacing.lg,
      lg: theme.spacing.xl,
      xl: String(Number(theme.spacing.xl) * 1.25)
    };
    
    return paddingMap[padding as keyof typeof paddingMap] || paddingMap.lg;
  };

  /**
   * Get alignment value
   */
  private getAlignmentValue = (): string => {
    const { align = 'right' } = this.props;
    
    const alignmentMap = {
      left: 'flex-start',
      center: 'center',
      right: 'flex-end',
      'space-between': 'space-between'
    };
    
    return alignmentMap[align] || alignmentMap.right;
  };

  /**
   * Create modal footer styles
   */
  private createModalFooterStyles = (): string => {
    const { theme, showBorder = true, className = '' } = this.props;
    const padding = this.getPaddingValue();
    const alignment = this.getAlignmentValue();

    return css`
      display: flex;
      align-items: center;
      justify-content: ${alignment};
      gap: ${theme.spacing.sm};
      padding: ${padding};
      border-top: ${showBorder ? `1px solid ${theme.colors.border.medium}` : 'none'};
      background-color: ${theme.colors.background.primary};
      border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
      
      /* Footer actions */
      .modal-footer-actions {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        
        &.modal-footer-actions-left {
          justify-content: flex-start;
        }
        
        &.modal-footer-actions-center {
          justify-content: center;
        }
        
        &.modal-footer-actions-right {
          justify-content: flex-end;
        }
        
        &.modal-footer-actions-space-between {
          justify-content: space-between;
        }
      }
      
      /* Footer sections */
      .modal-footer-section {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        
        &.modal-footer-section-left {
          margin-right: auto;
        }
        
        &.modal-footer-section-right {
          margin-left: auto;
        }
      }
      
      /* Footer text */
      .modal-footer-text {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.neutral[600]};
        margin: 0;
      }
      
      /* Footer helper text */
      .modal-footer-helper {
        font-size: ${theme.typography.fontSize.xs};
        color: ${theme.colors.neutral[500]};
        margin-top: ${theme.spacing.xs};
      }
      
      /* Footer button groups */
      .modal-footer-button-group {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
        
        .modal-footer-button {
          min-width: 80px;
          
          &:first-child:not(:last-child) {
            margin-right: ${theme.spacing.xs};
          }
          
          &:last-child:not(:first-child) {
            margin-left: ${theme.spacing.xs};
          }
        }
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border-top-width: ${showBorder ? '2px' : '0'};
      }
    `;
  };

  public override render(): ReactNode {
    const { children, className = '', testId } = this.props;

    return (
      <div
        className={cx('modal-footer', this.createModalFooterStyles(), className)}
        data-testid={testId}
        role="region"
        aria-label="Modal footer"
      >
        {children}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for ModalFooter
 */
const ModalFooterWithRef = forwardRef<HTMLDivElement, IModalFooterProps>(
  (props, ref) => {
    return <ModalFooter {...props} ref={ref as any} />;
  }
);

ModalFooterWithRef.displayName = 'ModalFooter';

export default ModalFooterWithRef;
