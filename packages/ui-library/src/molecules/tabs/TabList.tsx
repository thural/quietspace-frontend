/**
 * Tab List Molecule - Tab navigation list composed of TabItem atoms
 * 
 * Composes TabItem atoms into a complete tab navigation system with
 * keyboard navigation, active state management, and accessibility.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, KeyboardEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import TabItem from '../../atoms/tabs/TabItem';
import type { ITabItemProps } from '../../atoms/tabs/TabItem';

/**
 * Tab orientation type
 */
export type TabOrientation = 'horizontal' | 'vertical';

/**
 * Tab list props interface
 */
export interface ITabListProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Active tab value */
  activeValue?: string;
  
  /** Default active tab value */
  defaultActiveValue?: string;
  
  /** Tab items */
  tabs: Array<Omit<ITabItemProps, 'active' | 'onClick' | 'theme'>>;
  
  /** Tab orientation */
  orientation?: TabOrientation;
  
  /** Component size */
  size?: ComponentSize;
  
  /** Tab variant */
  variant?: 'default' | 'outlined' | 'filled' | 'pills';
  
  /** Tab color */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  
  /** Whether to show indicators */
  showIndicators?: boolean;
  
  /** Whether tabs are animated */
  animated?: boolean;
  
  /** Change handler */
  onChange?: (value: string) => void;
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Tab List Component - Molecule for tab navigation
 */
class TabList extends PureComponent<ITabListProps> {
  /**
   * Handle tab click
   */
  private handleTabClick = (value: string, event: React.MouseEvent<HTMLButtonElement>) => {
    if (this.props.onChange) {
      this.props.onChange(value);
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { activeValue, tabs, orientation = 'horizontal' } = this.props;
    
    if (!activeValue) return;
    
    const currentIndex = tabs.findIndex(tab => tab.value === activeValue);
    if (currentIndex === -1) return;
    
    let nextIndex = currentIndex;
    
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        if (orientation === 'horizontal' && event.key === 'ArrowRight') {
          nextIndex = (currentIndex + 1) % tabs.length;
        } else if (orientation === 'vertical' && event.key === 'ArrowDown') {
          nextIndex = (currentIndex + 1) % tabs.length;
        }
        break;
        
      case 'ArrowLeft':
      case 'ArrowUp':
        if (orientation === 'horizontal' && event.key === 'ArrowLeft') {
          nextIndex = currentIndex === 0 ? tabs.length - 1 : currentIndex - 1;
        } else if (orientation === 'vertical' && event.key === 'ArrowUp') {
          nextIndex = currentIndex === 0 ? tabs.length - 1 : currentIndex - 1;
        }
        break;
        
      case 'Home':
        nextIndex = 0;
        break;
        
      case 'End':
        nextIndex = tabs.length - 1;
        break;
        
      default:
        return;
    }
    
    if (nextIndex !== currentIndex) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      if (this.props.onChange) {
        this.props.onChange(nextTab.value);
      }
    }
  };

  /**
   * Create tab list styles
   */
  private createTabListStyles = (): string => {
    const { theme, orientation = 'horizontal', size = 'md', variant = 'default', className = '' } = this.props;

    const sizeMap = {
      xs: { gap: '4px' },
      sm: { gap: '6px' },
      md: { gap: '8px' },
      lg: { gap: '10px' },
      xl: { gap: '12px' }
    };

    const currentSize = sizeMap[size] || sizeMap.md;

    return css`
      .tab-list {
        display: flex;
        ${orientation === 'horizontal' ? css`
          flex-direction: row;
          align-items: center;
          border-bottom: ${variant === 'default' ? `1px solid ${theme.colors.border.medium}` : 'none'};
        ` : css`
          flex-direction: column;
          align-items: stretch;
          border-right: ${variant === 'default' ? `1px solid ${theme.colors.border.medium}` : 'none'};
        `}
        
        gap: ${currentSize.gap};
        position: relative;
        
        /* Tab indicator */
        ${this.props.showIndicators && variant === 'default' && css`
          &::after {
            content: '';
            position: absolute;
            ${orientation === 'horizontal' ? css`
              bottom: -1px;
              left: 0;
              right: 0;
              height: 2px;
            ` : css`
              top: 0;
              bottom: 0;
              right: -1px;
              width: 2px;
            `}
            background-color: ${theme.colors.brand[500]};
            border-radius: ${orientation === 'horizontal' ? `${theme.radius.sm} ${theme.radius.sm} 0 0` : `0 ${theme.radius.sm} ${theme.radius.sm} 0`};
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            transform-origin: ${orientation === 'horizontal' ? 'left center' : 'center top'};
          }
        `}
        
        /* Animated transitions */
        ${this.props.animated && css`
          .tab-item {
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
          }
        `}
        
        /* Focus management */
        &:focus-within {
          outline: 2px solid ${theme.colors.brand[300]};
          outline-offset: 2px;
          border-radius: ${theme.radius.md};
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          ${orientation === 'horizontal' && css`
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            
            &::-webkit-scrollbar {
              display: none;
            }
          `}
        }
      }
    `;
  };

  public override render(): ReactNode {
    const { 
      activeValue, 
      defaultActiveValue,
      tabs, 
      orientation = 'horizontal', 
      size = 'md',
      variant = 'default',
      color = 'primary',
      className = '', 
      testId 
    } = this.props;
    
    const currentActiveValue = activeValue || defaultActiveValue;

    return (
      <div
        className={cx('tab-list', this.createTabListStyles(), className)}
        data-testid={testId}
        role="tablist"
        aria-orientation={orientation}
        onKeyDown={this.handleKeyDown}
      >
        {tabs.map((tab) => (
          <TabItem
            key={tab.value}
            value={tab.value}
            label={tab.label}
            leftSection={tab.leftSection}
            rightSection={tab.rightSection}
            disabled={tab.disabled}
            color={color}
            variant={variant}
            size={size}
            active={tab.value === currentActiveValue}
            onClick={this.handleTabClick}
            theme={this.props.theme}
          />
        ))}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for TabList
 */
const TabListWithRef = forwardRef<HTMLDivElement, ITabListProps>(
  (props, ref) => {
    return <TabList {...props} ref={ref as any} />;
  }
);

TabListWithRef.displayName = 'TabList';

export default TabListWithRef;
