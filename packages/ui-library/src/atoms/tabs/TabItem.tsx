/**
 * Tab Item Atom - Individual tab button
 * 
 * Basic tab button component that displays a single tab in a tab list.
 * Can be used independently or as part of larger tab molecules.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, MouseEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Tab color options
 */
export type TabColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Tab variant type
 */
export type TabVariant = 'default' | 'outlined' | 'filled' | 'pills';

/**
 * Tab item props interface
 */
export interface ITabItemProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Unique identifier for the tab */
  value: string;
  
  /** Tab label content */
  label?: ReactNode;
  
  /** Left section content (icon, etc.) */
  leftSection?: ReactNode;
  
  /** Right section content (badge, etc.) */
  rightSection?: ReactNode;
  
  /** Whether the tab is active */
  active?: boolean;
  
  /** Whether the tab is disabled */
  disabled?: boolean;
  
  /** Tab color */
  color?: TabColor;
  
  /** Tab variant */
  variant?: TabVariant;
  
  /** Component size */
  size?: ComponentSize;
  
  /** Click handler */
  onClick?: (value: string, event: MouseEvent<HTMLButtonElement>) => void;
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Tab Item Component - Pure atom for individual tab buttons
 */
class TabItem extends PureComponent<ITabItemProps> {
  /**
   * Handle tab click
   */
  private handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const { value, onClick } = this.props;
    
    if (onClick && !this.props.disabled) {
      onClick(value, event);
    }
  };

  /**
   * Get color value
   */
  private getColorValue = (): string => {
    const { theme, color = 'primary', active } = this.props;
    
    const colorMap = {
      primary: theme.colors.brand[500],
      secondary: theme.colors.neutral[600],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.semantic.info
    };
    
    return colorMap[color] || colorMap.primary;
  };

  /**
   * Create tab item styles
   */
  private createTabItemStyles = (): string => {
    const { 
      active = false, 
      disabled = false, 
      color = 'primary', 
      variant = 'default', 
      size = 'md',
      className = '' 
    } = this.props;
    
    const { theme } = this.props;
    const tabColor = this.getColorValue();

    const sizeMap = {
      xs: { padding: '6px 12px', fontSize: '12px', gap: '4px' },
      sm: { padding: '8px 16px', fontSize: '13px', gap: '6px' },
      md: { padding: '10px 20px', fontSize: '14px', gap: '8px' },
      lg: { padding: '12px 24px', fontSize: '15px', gap: '10px' },
      xl: { padding: '14px 28px', fontSize: '16px', gap: '12px' }
    };

    const currentSize = sizeMap[size] || sizeMap.md;

    return css`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: ${currentSize.gap};
      padding: ${currentSize.padding};
      font-size: ${currentSize.fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      border: none;
      border-radius: ${variant === 'pills' ? theme.radius.full : theme.radius.md};
      cursor: pointer;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      position: relative;
      white-space: nowrap;
      user-select: none;

      /* Default variant */
      ${variant === 'default' && css`
        color: ${active ? tabColor : theme.colors.text.primary};
        background-color: transparent;
        
        ${active && css`
          font-weight: ${theme.typography.fontWeight.bold};
          
          &::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 2px;
            background-color: ${tabColor};
            border-radius: ${theme.radius.sm} ${theme.radius.sm} 0 0;
          }
        `}
        
        &:hover:not(:disabled) {
          color: ${tabColor};
          background-color: ${theme.colors.background.secondary};
        }
      `}

      /* Outlined variant */
      ${variant === 'outlined' && css`
        color: ${active ? tabColor : theme.colors.text.primary};
        background-color: ${active ? tabColor : 'transparent'};
        border: 1px solid ${active ? tabColor : theme.colors.border.medium};
        
        ${active && css`
          color: ${theme.colors.text.inverse};
        `}
        
        &:hover:not(:disabled) {
          background-color: ${active ? tabColor : theme.colors.background.secondary};
          border-color: ${tabColor};
          ${!active && css`color: ${tabColor};`}
        }
      `}

      /* Filled variant */
      ${variant === 'filled' && css`
        color: ${active ? theme.colors.text.inverse : theme.colors.text.primary};
        background-color: ${active ? tabColor : 'transparent'};
        
        &:hover:not(:disabled) {
          background-color: ${active ? tabColor : theme.colors.background.secondary};
          ${!active && css`color: ${tabColor};`}
        }
      `}

      /* Pills variant */
      ${variant === 'pills' && css`
        color: ${active ? theme.colors.text.inverse : theme.colors.text.primary};
        background-color: ${active ? tabColor : 'transparent'};
        border: 1px solid ${active ? tabColor : theme.colors.border.medium};
        
        &:hover:not(:disabled) {
          background-color: ${active ? tabColor : theme.colors.background.secondary};
          border-color: ${tabColor};
          ${!active && css`color: ${tabColor};`}
        }
      `}

      /* Disabled state */
      ${disabled && css`
        color: ${theme.colors.neutral[400]};
        background-color: transparent;
        border-color: ${theme.colors.border.light};
        cursor: not-allowed;
        pointer-events: none;
        opacity: 0.6;
        
        &::after {
          display: none;
        }
      `}

      /* Focus states */
      &:focus {
        outline: 2px solid ${tabColor}40;
        outline-offset: 2px;
      }

      /* Active states */
      &:active {
        transform: scale(0.98);
      }

      /* Left section */
      .tab-item-left {
        display: flex;
        align-items: center;
      }

      /* Right section */
      .tab-item-right {
        display: flex;
        align-items: center;
      }

      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border-width: 2px;
        
        ${variant === 'default' && active && css`
          border: 2px solid ${tabColor};
          border-bottom: none;
        `}
      }

      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        &:active {
          transform: none;
        }
      }
    `;
  };

  public override render(): ReactNode {
    const { 
      value, 
      label, 
      leftSection, 
      rightSection, 
      active = false, 
      disabled = false,
      className = '', 
      testId 
    } = this.props;

    return (
      <button
        className={cx('tab-item', this.createTabItemStyles(), className)}
        data-testid={testId}
        type="button"
        role="tab"
        aria-selected={active}
        aria-disabled={disabled}
        disabled={disabled}
        onClick={this.handleClick}
      >
        {leftSection && (
          <span className="tab-item-left">
            {leftSection}
          </span>
        )}
        
        {label && (
          <span className="tab-item-label">
            {label}
          </span>
        )}
        
        {rightSection && (
          <span className="tab-item-right">
            {rightSection}
          </span>
        )}
      </button>
    );
  }
}

/**
 * Forward ref wrapper for TabItem
 */
const TabItemWithRef = forwardRef<HTMLButtonElement, ITabItemProps>(
  (props, ref) => {
    return <TabItem {...props} ref={ref as any} />;
  }
);

TabItemWithRef.displayName = 'TabItem';

export default TabItemWithRef;
