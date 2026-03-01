/**
 * Menu Component Interface
 * 
 * Enterprise-grade interface for menu component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Menu variant types
 */
export type MenuVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Menu mode types
 */
export type MenuMode = 'vertical' | 'horizontal' | 'inline';

/**
 * Menu theme types
 */
export type MenuTheme = 'light' | 'dark';

/**
 * Menu item interface
 */
export interface IMenuItem {
  /** Item key */
  key: string;
  /** Item label */
  label: ReactNode;
  /** Item icon */
  icon?: ReactNode;
  /** Item is disabled */
  disabled?: boolean;
  /** Item is selected */
  selected?: boolean;
  /** Item has children */
  children?: IMenuItem[];
  /** Item is dangerous */
  danger?: boolean;
  /** Item onClick handler */
  onClick?: (item: IMenuItem) => void;
  /** Item className */
  className?: string;
  /** Item data */
  data?: Record<string, unknown>;
}

/**
 * Menu component props interface
 */
export interface IMenuProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Menu items */
  items: IMenuItem[];
  /** Menu variant for visual styling */
  variant?: MenuVariant;
  /** Menu size for responsive design */
  size?: ComponentSize;
  /** Menu mode */
  mode?: MenuMode;
  /** Menu theme */
  menuTheme?: MenuTheme;
  /** Menu is collapsed */
  collapsed?: boolean;
  /** Menu is inline */
  inline?: boolean;
  /** Menu is bordered */
  bordered?: boolean;
  /** Menu is disabled */
  disabled?: boolean;
  /** Default selected keys */
  defaultSelectedKeys?: string[];
  /** Default open keys */
  defaultOpenKeys?: string[];
  /** Selected keys */
  selectedKeys?: string[];
  /** Open keys */
  openKeys?: string[];
  /** Multiple selection */
  multiple?: boolean;
  /** Selectable */
  selectable?: boolean;
  /** Expandable */
  expandable?: boolean;
  /** Show icons */
  showIcons?: boolean;
  /** Show arrows */
  showArrows?: boolean;
  /** Menu onClick handler */
  onClick?: (item: IMenuItem) => void;
  /** Menu onSelect handler */
  onSelect?: (selectedKeys: string[], selectedItems: IMenuItem[]) => void;
  /** Menu onDeselect handler */
  onDeselect?: (selectedKeys: string[], selectedItems: IMenuItem[]) => void;
  /** Menu onOpenChange handler */
  onOpenChange?: (openKeys: string[]) => void;
  /** Menu onCollapse handler */
  onCollapse?: (collapsed: boolean) => void;
  /** Item render */
  itemRender?: (item: IMenuItem, index: number) => ReactNode;
  /** Label render */
  labelRender?: (label: ReactNode, item: IMenuItem) => ReactNode;
  /** Icon render */
  iconRender?: (icon: ReactNode, item: IMenuItem) => ReactNode;
  /** Submenu render */
  submenuRender?: (items: IMenuItem[], parentItem: IMenuItem) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom menu ID */
  id?: string;
  /** Menu aria label for accessibility */
  ariaLabel?: string;
  /** Menu aria described by */
  ariaDescribedBy?: string;
  /** Menu aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Menu style configuration interface
 */
export interface IMenuStyleConfig {
  /** Menu variant */
  variant?: MenuVariant;
  /** Menu size */
  size?: ComponentSize;
  /** Menu mode */
  mode?: MenuMode;
  /** Menu theme */
  menuTheme?: MenuTheme;
  /** Collapsed modifier */
  collapsed?: boolean;
  /** Inline modifier */
  inline?: boolean;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Multiple modifier */
  multiple?: boolean;
  /** Selectable modifier */
  selectable?: boolean;
  /** Expandable modifier */
  expandable?: boolean;
  /** Show icons modifier */
  showIcons?: boolean;
  /** Show arrows modifier */
  showArrows?: boolean;
}

/**
 * Menu component state interface
 */
export interface IMenuState {
  /** Whether menu is mounted */
  isMounted: boolean;
  /** Selected keys */
  selectedKeys: Set<string>;
  /** Open keys */
  openKeys: Set<string>;
  /** Is collapsed */
  collapsed: boolean;
}

export default IMenuProps;
