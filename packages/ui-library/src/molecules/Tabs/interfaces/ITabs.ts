/**
 * Tabs Component Interface
 * 
 * Enterprise-grade interface for tabs navigation component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Tab item interface
 */
export interface TabItem {
  /** Tab unique key */
  key: string;
  /** Tab label */
  label: string;
  /** Tab content */
  content?: ReactNode;
  /** Tab icon */
  icon?: ReactNode;
  /** Whether tab is disabled */
  disabled?: boolean;
  /** Whether tab is hidden */
  hidden?: boolean;
  /** Tab badge content */
  badge?: string | number;
  /** Tab tooltip */
  tooltip?: string;
  /** Custom tab renderer */
  render?: (item: TabItem, isActive: boolean) => ReactNode;
  /** Click handler */
  onClick?: (item: TabItem) => void;
}

/**
 * Tabs component props interface
 */
export interface ITabsProps {
  /** Tab items */
  items: TabItem[];
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Component size for responsive design */
  size?: ComponentSize;
  /** Tabs variant for visual styling */
  variant?: 'default' | 'pills' | 'underline' | 'segmented';
  /** Tabs orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Tabs position */
  position?: 'top' | 'right' | 'bottom' | 'left';
  /** Active tab key */
  activeKey?: string;
  /** Default active tab key */
  defaultActiveKey?: string;
  /** Whether tabs are controlled */
  controlled?: boolean;
  /** Whether to show tab content */
  showContent?: boolean;
  /** Whether to animate tab transitions */
  animated?: boolean;
  /** Whether to center tabs */
  centered?: boolean;
  /** Whether to grow tabs to fill container */
  grow?: boolean;
  /** Whether to justify tabs */
  justify?: boolean;
  /** Whether to show tab borders */
  showBorder?: boolean;
  /** Whether to show tab icons */
  showIcons?: boolean;
  /** Whether to show tab badges */
  showBadges?: boolean;
  /** Whether to show tab tooltips */
  showTooltips?: boolean;
  /** Whether to allow tab overflow scrolling */
  scrollable?: boolean;
  /** Whether to show tab overflow indicators */
  showOverflowIndicators?: boolean;
  /** Tab change handler */
  onChange?: (activeKey: string, item: TabItem) => void;
  /** Tab click handler */
  onTabClick?: (item: TabItem) => void;
  /** Tab close handler */
  onTabClose?: (item: TabItem) => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Tabs container width */
  width?: string | number;
  /** Tabs container height */
  height?: string | number;
  /** Content panel height */
  contentHeight?: string | number;
  /** Minimum tab width */
  minTabWidth?: string | number;
  /** Maximum tab width */
  maxTabWidth?: string | number;
  /** Tab padding */
  tabPadding?: string | number;
  /** Content padding */
  contentPadding?: string | number;
}

/**
 * Tabs style configuration interface
 */
export interface ITabsStyleConfig {
  /** Component size */
  size?: ComponentSize;
  /** Tabs variant */
  variant?: 'default' | 'pills' | 'underline' | 'segmented';
  /** Tabs orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Tabs position */
  position?: 'top' | 'right' | 'bottom' | 'left';
  /** Show content modifier */
  showContent?: boolean;
  /** Animated modifier */
  animated?: boolean;
  /** Centered modifier */
  centered?: boolean;
  /** Grow modifier */
  grow?: boolean;
  /** Justify modifier */
  justify?: boolean;
  /** Show border modifier */
  showBorder?: boolean;
  /** Scrollable modifier */
  scrollable?: boolean;
  /** Show overflow indicators modifier */
  showOverflowIndicators?: boolean;
}

/**
 * Tabs component state interface
 */
export interface ITabsState {
  /** Current active tab key */
  activeKey: string;
  /** Whether tabs are scrolling */
  isScrolling: boolean;
  /** Scroll position */
  scrollPosition: number;
  /** Whether tabs can scroll left */
  canScrollLeft: boolean;
  /** Whether tabs can scroll right */
  canScrollRight: boolean;
  /** Overflow tabs */
  overflowTabs: TabItem[];
  /** Visible tabs */
  visibleTabs: TabItem[];
}

export default ITabsProps;
