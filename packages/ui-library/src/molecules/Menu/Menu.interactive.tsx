/**
 * Interactive Menu Component
 * 
 * Revolutionary atomic component with single responsibility for interactive menu layout.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveMenuProps } from './interfaces/IMenu.interactive';
import type { MenuItem } from './interfaces/IMenu.base';

/**
 * Interactive Menu Component State
 */
interface IInteractiveMenuState extends IBaseComponentState {
  /** Selected menu keys */
  selectedKeys?: string[];

  /** Open submenu keys */
  openKeys?: string[];

  /** Collapsed state */
  collapsed?: boolean;

  /** Focused menu key */
  focusedKey?: string;

  /** Hovered menu key */
  hoveredKey?: string;

  /** Active menu key */
  activeKey?: string;
}

/**
 * Interactive Menu Component - Single Responsibility: Interactive Menu Layout
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (selectedKeys, openKeys, collapsed, focusedKey, hoveredKey, activeKey)
 * - Has side effects (event handling, selection, expansion, navigation)
 * - Follows proper base class component decision logic
 */
export class InteractiveMenu extends BaseClassComponent<IInteractiveMenuProps, IInteractiveMenuState> {
  static displayName = 'InteractiveMenu';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveMenuState> {
    return {
      selectedKeys: this.props.selectedKeys || this.props.defaultSelectedKeys || [],
      openKeys: this.props.openKeys || this.props.defaultOpenKeys || [],
      collapsed: this.props.collapsed || this.props.inlineCollapsed || false,
      focusedKey: undefined,
      hoveredKey: undefined,
      activeKey: this.props.activeKey,
    };
  }

  /**
   * Handle menu item click
   */
  private handleItemClick = (item: MenuItem, key: string, event: React.MouseEvent) => {
    const {
      multiple = false,
      selectable = true,
      onSelect,
      onDeselect,
      onItemClick,
      triggerSubMenuAction = 'click'
    } = this.props;

    const { selectedKeys = [] } = this.state;

    // Handle submenu click
    if (item.children && item.children.length > 0) {
      if (triggerSubMenuAction === 'click') {
        this.toggleSubmenu(key);
      }
      this.props.onSubMenuClick?.(item, key);
      return;
    }

    // Handle item selection
    if (selectable && !item.disabled) {
      let newSelectedKeys: string[];

      if (multiple) {
        if (selectedKeys.includes(key)) {
          newSelectedKeys = selectedKeys.filter(k => k !== key);
          onDeselect?.(newSelectedKeys, item);
        } else {
          newSelectedKeys = [...selectedKeys, key];
          onSelect?.(newSelectedKeys, item);
        }
      } else {
        newSelectedKeys = [key];
        onSelect?.(newSelectedKeys, item);
      }

      this.safeSetState({ selectedKeys: newSelectedKeys });
    }

    onItemClick?.(item, key);
  };

  /**
   * Handle submenu toggle
   */
  private toggleSubmenu = (key: string) => {
    const { openKeys = [], onOpenChange } = this.props;

    let newOpenKeys: string[];
    if (openKeys.includes(key)) {
      newOpenKeys = openKeys.filter(k => k !== key);
    } else {
      newOpenKeys = [...openKeys, key];
    }

    this.safeSetState({ openKeys: newOpenKeys });
    onOpenChange?.(newOpenKeys);
  };

  /**
   * Handle menu collapse
   */
  private handleCollapse = (collapsed: boolean) => {
    const { onCollapse, onExpand } = this.props;

    this.safeSetState({ collapsed });

    if (collapsed) {
      onCollapse?.(collapsed);
    } else {
      onExpand?.(!collapsed);
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { items = [], menuMode = 'vertical' } = this.props;
    const { focusedKey, selectedKeys = [] } = this.state;

    switch (event.key) {
      case 'ArrowDown':
        if (menuMode === 'vertical') {
          this.navigateMenu('down', focusedKey, items);
          event.preventDefault();
        }
        break;
      case 'ArrowUp':
        if (menuMode === 'vertical') {
          this.navigateMenu('up', focusedKey, items);
          event.preventDefault();
        }
        break;
      case 'ArrowRight':
        if (menuMode === 'horizontal') {
          this.navigateMenu('right', focusedKey, items);
          event.preventDefault();
        }
        break;
      case 'ArrowLeft':
        if (menuMode === 'horizontal') {
          this.navigateMenu('left', focusedKey, items);
          event.preventDefault();
        }
        break;
      case 'Enter':
      case ' ':
        if (focusedKey) {
          const item = this.findMenuItem(focusedKey, items);
          if (item) {
            this.handleItemClick(item, focusedKey, {} as React.MouseEvent);
          }
        }
        event.preventDefault();
        break;
      case 'Escape':
        this.safeSetState({ focusedKey: undefined });
        break;
    }

    this.props.onKeyDown?.(event);
  };

  /**
   * Navigate menu items
   */
  private navigateMenu = (direction: 'up' | 'down' | 'left' | 'right', currentKey: string | undefined, items: MenuItem[]): void => {
    const flatItems = this.flattenMenuItems(items);
    const currentIndex = currentKey ? flatItems.findIndex(item => item.key === currentKey) : -1;

    let newIndex = currentIndex;

    switch (direction) {
      case 'up':
        newIndex = currentIndex > 0 ? currentIndex - 1 : flatItems.length - 1;
        break;
      case 'down':
        newIndex = currentIndex < flatItems.length - 1 ? currentIndex + 1 : 0;
        break;
      case 'left':
        newIndex = currentIndex > 0 ? currentIndex - 1 : flatItems.length - 1;
        break;
      case 'right':
        newIndex = currentIndex < flatItems.length - 1 ? currentIndex + 1 : 0;
        break;
    }

    if (newIndex >= 0 && newIndex < flatItems.length) {
      const newFocusedKey = flatItems[newIndex].key;
      this.safeSetState({ focusedKey: newFocusedKey, activeKey: newFocusedKey });
    }
  };

  /**
   * Flatten menu items for navigation
   */
  private flattenMenuItems = (items: MenuItem[]): MenuItem[] => {
    const result: MenuItem[] = [];

    const flatten = (items: MenuItem[]) => {
      items.forEach(item => {
        if (item.type !== 'divider' && item.type !== 'group') {
          result.push(item);
        }
        if (item.children) {
          flatten(item.children);
        }
      });
    };

    flatten(items);
    return result;
  };

  /**
   * Find menu item by key
   */
  private findMenuItem = (key: string, items: MenuItem[]): MenuItem | undefined => {
    for (const item of items) {
      if (item.key === key) {
        return item;
      }
      if (item.children) {
        const found = this.findMenuItem(key, item.children);
        if (found) return found;
      }
    }
    return undefined;
  };

  /**
   * Handle item hover
   */
  private handleItemHover = (key: string, hovered: boolean) => {
    const { triggerSubMenuAction = 'hover', openSubMenuDelay = 300 } = this.props;

    this.safeSetState({ hoveredKey: hovered ? key : undefined });

    if (hovered && triggerSubMenuAction === 'hover') {
      setTimeout(() => {
        const item = this.findMenuItem(key, this.props.items || []);
        if (item && item.children && item.children.length > 0) {
          this.toggleSubmenu(key);
        }
      }, openSubMenuDelay);
    }
  };

  /**
   * Render menu item
   */
  private renderMenuItem = (item: MenuItem, level: number = 0): ReactNode => {
    const {
      menuSize = 'md',
      menuTheme = 'light',
      triggerSubMenuAction = 'hover',
      inlineIndent = 24
    } = this.props;

    const {
      selectedKeys = [],
      openKeys = [],
      focusedKey,
      hoveredKey,
      activeKey,
      collapsed = false
    } = this.state;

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
            {item.children?.map((child: MenuItem) => this.renderMenuItem(child, level + 1))}
          </div>
        </div>
      );
    }

    const isSelected = selectedKeys.includes(item.key);
    const isOpen = openKeys.includes(item.key);
    const isFocused = focusedKey === item.key;
    const isHovered = hoveredKey === item.key;
    const isActive = activeKey === item.key;

    const itemClasses = [
      'menu-item',
      `menu-item-${menuSize}`,
      `menu-item-${menuTheme}`,
      item.disabled && 'menu-item-disabled',
      isSelected && 'menu-item-selected',
      isFocused && 'menu-item-focused',
      isHovered && 'menu-item-hovered',
      isActive && 'menu-item-active',
      item.className
    ].filter(Boolean).join(' ');

    const itemStyle: React.CSSProperties = {
      ...item.style,
      paddingLeft: level > 0 && !collapsed ? `${level * inlineIndent}px` : undefined
    };

    return (
      <div
        key={item.key}
        className={itemClasses}
        style={itemStyle}
        role="menuitem"
        aria-disabled={item.disabled}
        aria-selected={isSelected}
        aria-expanded={item.children ? isOpen : undefined}
        onClick={(e) => this.handleItemClick(item, item.key, e)}
        onMouseEnter={() => this.handleItemHover(item.key, true)}
        onMouseLeave={() => this.handleItemHover(item.key, false)}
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
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </div>
            {isOpen && (
              <div className="menu-submenu-items">
                {item.children.map((child: MenuItem) => this.renderMenuItem(child, level + 1))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render interactive menu content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      children,
      menuVariant = 'default',
      menuSize = 'md',
      menuMode = 'vertical',
      menuTheme = 'light',
      items = [],
      bordered = false,
      scrollable = false,
      className,
      testId,
      style
    } = this.props;

    const { collapsed = false } = this.state;

    // Build menu classes based on props
    const menuClasses = [
      'menu',
      `menu-${menuVariant}`,
      `menu-${menuSize}`,
      `menu-${menuMode}`,
      `menu-${menuTheme}`,
      collapsed && 'menu-collapsed',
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
        data-testid={testId || 'interactive-menu'}
        className={menuClasses}
        style={containerStyle}
        role="menu"
        onKeyDown={this.handleKeyDown}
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

export default InteractiveMenu;
