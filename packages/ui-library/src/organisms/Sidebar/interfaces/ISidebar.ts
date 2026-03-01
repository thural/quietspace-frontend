import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Sidebar item interface
 */
export interface ISidebarItem {
  /** Unique identifier for the item */
  id: string;

  /** Display label for the item */
  label: string;

  /** Icon component or element */
  icon?: ReactNode;

  /** Badge count or indicator */
  badge?: string | number;

  /** Whether the item is disabled */
  disabled?: boolean;

  /** Additional CSS classes */
  className?: string;

  /** Click handler for the item */
  onClick?: (itemId: string) => void;
}

/**
 * Sidebar section interface
 */
export interface ISidebarSection {
  /** Section identifier */
  id: string;

  /** Section title */
  title?: string;

  /** Items in this section */
  items: ISidebarItem[];

  /** Whether section is collapsible */
  collapsible?: boolean;

  /** Default collapsed state */
  defaultCollapsed?: boolean;
}

/**
 * Sidebar component props interface
 */
export interface ISidebarProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;

  /** Sidebar variant */
  variant?: ComponentVariant | 'default';

  /** Sidebar size */
  size?: ComponentSize;

  /** Sidebar position */
  position?: 'left' | 'right';

  /** Sidebar items array */
  items?: ISidebarItem[];

  /** Sidebar sections array */
  sections?: ISidebarSection[];

  /** Sidebar title */
  title?: ReactNode;

  /** Logo component or element */
  logo?: ReactNode;

  /** Whether sidebar is collapsed by default */
  defaultCollapsed?: boolean;

  /** Default active item ID */
  defaultActiveItem?: string;

  /** Show collapse toggle button */
  showToggle?: boolean;

  /** Whether sidebar is fixed positioned */
  fixed?: boolean;

  /** Custom CSS classes */
  className?: string;

  /** Custom inline styles */
  style?: React.CSSProperties;

  /** Test ID for testing */
  testId?: string;

  /** Item click handler */
  onItemClick?: (itemId: string) => void;

  /** Collapse toggle handler */
  onToggleCollapse?: (isCollapsed: boolean) => void;

  /** Children content */
  children?: ReactNode;
}

/**
 * Sidebar component state interface
 */
export interface ISidebarState {
  /** Whether sidebar is collapsed */
  isCollapsed: boolean;

  /** Currently active item ID */
  activeItem: string | null;

  /** Whether mobile menu is open */
  isMobileOpen: boolean;
}

/**
 * Sidebar layout interface
 */
export interface ISidebarLayout {
  /** Header section */
  header?: ReactNode;

  /** Main content section */
  content?: ReactNode;

  /** Footer section */
  footer?: ReactNode;
}

/**
 * Sidebar theme tokens interface
 */
export interface ISidebarThemeTokens {
  /** Background color */
  backgroundColor: string;

  /** Text color */
  textColor: string;

  /** Border color */
  borderColor: string;

  /** Hover background color */
  hoverBackgroundColor: string;

  /** Active background color */
  activeBackgroundColor: string;

  /** Active text color */
  activeTextColor: string;

  /** Width variations */
  width: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

/**
 * Sidebar animation interface
 */
export interface ISidebarAnimation {
  /** Collapse/expand duration */
  collapseDuration: string;

  /** Item hover duration */
  hoverDuration: string;

  /** Mobile overlay duration */
  mobileOverlayDuration: string;

  /** Easing function */
  easing: string;
}

/**
 * Sidebar responsive configuration
 */
export interface ISidebarResponsive {
  /** Mobile breakpoint */
  mobileBreakpoint: string;

  /** Tablet breakpoint */
  tabletBreakpoint: string;

  /** Desktop breakpoint */
  desktopBreakpoint: string;

  /** Mobile behavior */
  mobileBehavior: 'overlay' | 'push' | 'slide';

  /** Tablet behavior */
  tabletBehavior: 'overlay' | 'push' | 'slide';
}
