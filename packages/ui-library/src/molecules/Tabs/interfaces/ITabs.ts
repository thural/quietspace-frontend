/**
 * Tabs Component Interface
 * 
 * Enterprise-grade interface for tabs navigation component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0 - Consolidated with organism features
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Tab color options (from organism)
 */
export type TabColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Tab variant type (consolidated)
 */
export type TabVariant = 'default' | 'pills' | 'underline' | 'segmented' | 'outlined' | 'filled';

/**
 * Tab justification type (from organism)
 */
export type TabJustify = 'center' | 'start' | 'end';

/**
 * Tab orientation type
 */
export type TabOrientation = 'horizontal' | 'vertical';

/**
 * Tab item interface (consolidated from molecules and organisms)
 */
export interface TabItem {
  /** Tab unique key */
  key: string;
  /** Tab unique value (organism) */
  value?: string;
  /** Tab label */
  label: string;
  /** Tab content */
  content?: ReactNode;
  /** Tab icon */
  icon?: ReactNode;
  /** Left section content (organism) */
  leftSection?: ReactNode;
  /** Right section content (organism) */
  rightSection?: ReactNode;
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
 * Consolidates features from molecules and organisms Tabs implementations
 */
export interface ITabsProps {
  /** Tab items (molecules mode) */
  items?: TabItem[];
  /** Tab children (organism mode) */
  children?: ReactNode;
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Component size for responsive design */
  size?: ComponentSize;
  /** Tabs variant for visual styling */
  variant?: TabVariant;
  /** Tabs color for active tabs (organism) */
  color?: TabColor;
  /** Tabs orientation */
  orientation?: TabOrientation;
  /** Tabs position */
  position?: 'top' | 'right' | 'bottom' | 'left';
  /** Active tab key (molecules) */
  activeKey?: string;
  /** Active tab value (organism) */
  value?: string;
  /** Default active tab key (molecules) */
  defaultActiveKey?: string;
  /** Default active tab value (organism) */
  defaultValue?: string;
  /** Whether tabs are controlled */
  controlled?: boolean;
  /** Whether to show tab content */
  showContent?: boolean;
  /** Whether to animate tab transitions */
  animated?: boolean;
  /** Whether to show tab indicators (organism) */
  showIndicator?: boolean;
  /** Whether to center tabs */
  centered?: boolean;
  /** Whether to grow tabs to fill container */
  grow?: boolean;
  /** Whether to justify tabs */
  justify?: boolean | TabJustify;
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
  /** Whether component is disabled (organism) */
  disabled?: boolean;
  /** Whether component is loading (organism) */
  loading?: boolean;
  /** Tab change handler */
  onChange?: (activeKey: string, item: TabItem) => void;
  /** Tab value change handler (organism) */
  onValueChange?: (value: string) => void;
  /** Tab click handler */
  onTabClick?: (item: TabItem) => void;
  /** Tab close handler */
  onTabClose?: (item: TabItem) => void;
  /** Focus handlers (organism) */
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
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
  /** Accessibility attributes */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Tabs style configuration interface
 */
export interface ITabsStyleConfig {
  /** Component size */
  size?: ComponentSize;
  /** Tabs variant */
  variant?: TabVariant;
  /** Tabs orientation */
  orientation?: TabOrientation;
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
  /** Internal active tab value (organism) */
  internalValue?: string;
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
  /** Whether component is mounted (organism) */
  mounted?: boolean;
  /** Whether component has error (organism) */
  hasError?: boolean;
  /** Error details if any (organism) */
  error?: Error | null;
}

export default ITabsProps;
