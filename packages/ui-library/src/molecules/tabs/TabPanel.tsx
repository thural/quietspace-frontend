/**
 * Tab Panel Molecule - Tab content panel
 * 
 * Provides content area for tab panels with proper accessibility
 * and animation support. Works in conjunction with TabList.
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
 * Tab panel props interface
 */
export interface ITabPanelProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Panel identifier */
  value: string;
  
  /** Whether panel is active */
  active?: boolean;
  
  /** Panel content */
  children: ReactNode;
  
  /** Component size */
  size?: ComponentSize;
  
  /** Panel padding */
  padding?: ComponentSize | 'none';
  
  /** Whether to show animations */
  animated?: boolean;
  
  /** Animation duration */
  animationDuration?: string;
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Tab Panel Component - Molecule for tab content
 */
class TabPanel extends PureComponent<ITabPanelProps> {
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
   * Create tab panel styles
   */
  private createTabPanelStyles = (): string => {
    const { theme, active = false, animated = false, animationDuration = '200ms', className = '' } = this.props;
    const padding = this.getPaddingValue();

    return css`
      .tab-panel {
        display: ${active ? 'block' : 'none'};
        padding: ${padding};
        color: ${theme.colors.text.primary};
        font-size: ${theme.typography.fontSize.base};
        line-height: ${theme.typography.lineHeight.normal};
        
        ${animated && css`
          opacity: ${active ? 1 : 0};
          transform: ${active ? 'translateY(0)' : 'translateY(10px)'};
          transition: all ${animationDuration} ${theme.animation.easing.ease};
          
          ${!active && css`
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            pointer-events: none;
          `}
        `}
        
        /* Content sections */
        .tab-panel-section {
          margin-bottom: ${theme.spacing.lg};
          
          &:last-child {
            margin-bottom: 0;
          }
        }
        
        .tab-panel-title {
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${theme.colors.text.primary};
          margin-bottom: ${theme.spacing.md};
        }
        
        .tab-panel-subtitle {
          font-size: ${theme.typography.fontSize.base};
          font-weight: ${theme.typography.fontWeight.medium};
          color: ${theme.colors.neutral[600]};
          margin-bottom: ${theme.spacing.sm};
        }
        
        .tab-panel-description {
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.neutral[500]};
          line-height: ${theme.typography.lineHeight.normal};
          margin-bottom: ${theme.spacing.md};
        }
        
        /* Loading state */
        .tab-panel-loading {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 200px;
          color: ${theme.colors.neutral[500]};
        }
        
        /* Empty state */
        .tab-panel-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 200px;
          color: ${theme.colors.neutral[500]};
          text-align: center;
          
          .tab-panel-empty-icon {
            font-size: 48px;
            margin-bottom: ${theme.spacing.md};
            opacity: 0.5;
          }
          
          .tab-panel-empty-title {
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            margin-bottom: ${theme.spacing.sm};
          }
          
          .tab-panel-empty-description {
            font-size: ${theme.typography.fontSize.sm};
            max-width: 400px;
          }
        }
        
        /* Error state */
        .tab-panel-error {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 200px;
          color: ${theme.colors.semantic.error};
          text-align: center;
          
          .tab-panel-error-icon {
            font-size: 48px;
            margin-bottom: ${theme.spacing.md};
          }
          
          .tab-panel-error-title {
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            margin-bottom: ${theme.spacing.sm};
          }
          
          .tab-panel-error-description {
            font-size: ${theme.typography.fontSize.sm};
            max-width: 400px;
          }
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          padding: ${theme.spacing.md};
          
          .tab-panel-title {
            font-size: ${theme.typography.fontSize.base};
          }
          
          .tab-panel-section {
            margin-bottom: ${theme.spacing.md};
          }
        }
        
        /* High contrast mode support */
        @media (prefers-contrast: high) {
          color: ${theme.colors.text.primary};
          font-weight: ${theme.typography.fontWeight.medium};
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          ${animated && css`
            transition: none;
            transform: none;
          `}
        }
      }
    `;
  };

  public override render(): ReactNode {
    const { 
      value, 
      active = false, 
      children, 
      className = '', 
      testId 
    } = this.props;

    return (
      <div
        className={cx('tab-panel', this.createTabPanelStyles(), className)}
        data-testid={testId}
        role="tabpanel"
        aria-labelledby={`tab-${value}`}
        hidden={!active}
      >
        {children}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for TabPanel
 */
const TabPanelWithRef = forwardRef<HTMLDivElement, ITabPanelProps>(
  (props, ref) => {
    return <TabPanel {...props} ref={ref as any} />;
  }
);

TabPanelWithRef.displayName = 'TabPanel';

export default TabPanelWithRef;
