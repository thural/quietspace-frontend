/**
 * Modal Content Atom - Modal content component
 * 
 * Basic modal content component that displays the main content area.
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
 * Modal content props interface
 */
export interface IModalContentProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Modal content */
  children: ReactNode;

  /** Content padding */
  padding?: ComponentSize | 'none';

  /** Whether content should scroll */
  scrollable?: boolean;

  /** Maximum height */
  maxHeight?: string | number;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Modal Content Component - Pure atom for modal content areas
 */
class ModalContent extends PureComponent<IModalContentProps> {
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
   * Create modal content styles
   */
  private createModalContentStyles = (): string => {
    const { theme, scrollable = false, maxHeight, className = '' } = this.props;
    const padding = this.getPaddingValue();

    return css`
      flex: 1;
      padding: ${padding};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.base};
      line-height: ${theme.typography.lineHeight.normal};
      
      ${scrollable && css`
        overflow-y: auto;
        overflow-x: hidden;
        
        /* Custom scrollbar styles */
        &::-webkit-scrollbar {
          width: 6px;
        }
        
        &::-webkit-scrollbar-track {
          background: ${theme.colors.background.secondary};
          border-radius: ${theme.radius.full};
        }
        
        &::-webkit-scrollbar-thumb {
          background: ${theme.colors.border.medium};
          border-radius: ${theme.radius.full};
          
          &:hover {
            background: ${theme.colors.border.dark};
          }
        }
      `}
      
      ${maxHeight && css`
        max-height: ${typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight};
      `}
      
      /* Content sections */
      .modal-content-section {
        margin-bottom: ${theme.spacing.lg};
        
        &:last-child {
          margin-bottom: 0;
        }
      }
      
      .modal-content-title {
        font-size: ${theme.typography.fontSize.lg};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
        margin-bottom: ${theme.spacing.md};
      }
      
      .modal-content-subtitle {
        font-size: ${theme.typography.fontSize.base};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.neutral[600]};
        margin-bottom: ${theme.spacing.sm};
      }
      
      .modal-content-description {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.neutral[500]};
        line-height: ${theme.typography.lineHeight.normal};
        margin-bottom: ${theme.spacing.md};
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        color: ${theme.colors.text.primary};
        font-weight: ${theme.typography.fontWeight.medium};
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        ${scrollable && css`
          scroll-behavior: auto;
        `}
      }
    `;
  };

  public override render(): ReactNode {
    const { children, className = '', testId } = this.props;

    return (
      <div
        className={cx('modal-content', this.createModalContentStyles(), className)}
        data-testid={testId}
        role="region"
        aria-label="Modal content"
      >
        {children}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for ModalContent
 */
const ModalContentWithRef = forwardRef<HTMLDivElement, IModalContentProps>(
  (props, ref) => {
    return <ModalContent {...props} ref={ref as any} />;
  }
);

ModalContentWithRef.displayName = 'ModalContent';

export default ModalContentWithRef;
