/**
 * Base Menu Component
 * 
 * Revolutionary atomic component with single responsibility for menu layout display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseMenuProps, MenuItem } from './interfaces/IMenu.base';

/**
 * Base Menu Component - Single Responsibility: Menu Layout Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseMenu extends PureComponentBase<IBaseMenuProps> {
  static displayName = 'BaseMenu';

  /**
   * Render menu item
   */
  private renderMenuItem = (item: MenuItem, level: number = 0): ReactNode => {
    const { menuSize = 'md', menuTheme = 'light' } = this.props;

    if (item.type === 'divider') {
      return (
        <div key={item.key} className="menu-divider" />
      );
    }

    if (item.type === 'group') {
      return (
        <div key={item.key} className="menu-group">
          <div className="menu-group-title">{item.label}</div>
          <div className="menu-group-items">
            {item.children?.map(child => this.renderMenuItem(child, level + 1))}
          </div>
        </div>
      );
    }

    const itemClasses = [
      'menu-item',
      `menu-item-${menuSize}`,
      `menu-item-${menuTheme}`,
      item.disabled && 'menu-item-disabled',
      item.selected && 'menu-item-selected',
      item.className
    ].filter(Boolean).join(' ');

    return (
      <div
        key={item.key}
        className={itemClasses}
        style={item.style}
        role="menuitem"
        aria-disabled={item.disabled}
        aria-selected={item.selected}
      >
        <div className="menu-item-content">
          {item.icon && (
            <div className="menu-item-icon">
              {item.icon}
            </div>
          )}
          <div className="menu-item-label">
            {item.label}
          </div>
          {item.badge && (
            <div className="menu-item-badge">
              {item.badge}
            </div>
          )}
        </div>
        {item.children && item.children.length > 0 && (
          <div className="menu-submenu">
            <div className="menu-submenu-arrow">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
              </svg>
            </div>
            <div className="menu-submenu-items">
              {item.children.map(child => this.renderMenuItem(child, level + 1))}
            </div>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render menu content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      menuVariant = 'default',
      menuSize = 'md',
      menuMode = 'vertical',
      menuTheme = 'light',
      items = [],
      defaultSelectedKeys = [],
      defaultOpenKeys = [],
      inlineCollapsed = false,
      bordered = false,
      scrollable = false,
      className,
      testId,
      style
    } = this.props;

    // Build menu classes based on props
    const menuClasses = [
      'menu',
      `menu-${menuVariant}`,
      `menu-${menuSize}`,
      `menu-${menuMode}`,
      `menu-${menuTheme}`,
      inlineCollapsed && 'menu-collapsed',
      bordered && 'menu-bordered',
      scrollable && 'menu-scrollable',
      className
    ].filter(Boolean).join(' ');

    // Menu container styles
    const containerStyle: React.CSSProperties = {
      ...style
    };

    return (
      <div 
        data-testid={testId || 'base-menu'} 
        className={menuClasses}
        style={containerStyle}
        role="menu"
        {...this.getAriaProps()}
      >
        {children || (
          <div className="menu-items">
            {items.map(item => this.renderMenuItem(item))}
          </div>
        )}
      </div>
    );
  }
}

export default BaseMenu;
