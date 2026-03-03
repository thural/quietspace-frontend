/**
 * Extended Navbar Components Interfaces
 * 
 * TypeScript interfaces for extended navbar components to achieve
 * full Mantine UI parity with comprehensive navigation variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Extended navbar types
 */
export type ExtendedNavbarType = 'sidebar' | 'top' | 'bottom' | 'mega' | 'centered' | 'minimal' | 'sticky';

/**
 * Extended navbar variants
 */
export type ExtendedNavbarVariant = 'primary' | 'secondary' | 'dark' | 'light' | 'transparent' | 'gradient';

/**
 * Extended navbar sizes
 */
export type ExtendedNavbarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Extended navbar positions
 */
export type ExtendedNavbarPosition = 'fixed' | 'sticky' | 'static' | 'absolute' | 'relative';

/**
 * Navbar item interface
 */
export interface NavbarItem {
  /** Item ID */
  id: string;
  /** Item label */
  label: string;
  /** Item URL */
  url?: string;
  /** Item icon */
  icon?: ReactNode;
  /** Item badge */
  badge?: string | number;
  /** Item is active */
  active?: boolean;
  /** Item is disabled */
  disabled?: boolean;
  /** Item children */
  children?: NavbarItem[];
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * Extended navbar configuration
 */
export interface ExtendedNavbarConfig {
  /** Show logo */
  showLogo?: boolean;
  /** Show search */
  showSearch?: boolean;
  /** Show user menu */
  showUserMenu?: boolean;
  /** Show notifications */
  showNotifications?: boolean;
  /** Collapsible */
  collapsible?: boolean;
  /** Auto hide */
  autoHide?: boolean;
  /** Transparent on scroll */
  transparentOnScroll?: boolean;
  /** Mobile responsive */
  mobileResponsive?: boolean;
  /** Animation */
  animated?: boolean;
  /** Shadow */
  shadow?: boolean;
  /** Border */
  border?: boolean;
}

/**
 * Sidebar navbar props
 */
export interface ISidebarNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navbar items */
  items: NavbarItem[];
  
  /** Logo */
  logo?: ReactNode;
  
  /** User info */
  user?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  
  /** Navbar variant */
  variant?: ExtendedNavbarVariant;
  
  /** Navbar size */
  size?: ExtendedNavbarSize;
  
  /** Navbar position */
  position?: ExtendedNavbarPosition;
  
  /** Navbar configuration */
  config?: ExtendedNavbarConfig;
  
  /** Collapsed state */
  collapsed?: boolean;
  
  /** On collapse toggle */
  onCollapseToggle?: (collapsed: boolean) => void;
  
  /** On item click */
  onItemClick?: (item: NavbarItem) => void;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Top navbar props
 */
export interface ITopNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navbar items */
  items: NavbarItem[];
  
  /** Logo */
  logo?: ReactNode;
  
  /** User info */
  user?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Navbar variant */
  variant?: ExtendedNavbarVariant;
  
  /** Navbar size */
  size?: ExtendedNavbarSize;
  
  /** Navbar position */
  position?: ExtendedNavbarPosition;
  
  /** Navbar configuration */
  config?: ExtendedNavbarConfig;
  
  /** On item click */
  onItemClick?: (item: NavbarItem) => void;
  
  /** On search */
  onSearch?: (query: string) => void;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Bottom navbar props
 */
export interface IBottomNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navbar items */
  items: NavbarItem[];
  
  /** Active item */
  activeItem?: string;
  
  /** Navbar variant */
  variant?: ExtendedNavbarVariant;
  
  /** Navbar size */
  size?: ExtendedNavbarSize;
  
  /** Navbar position */
  position?: ExtendedNavbarPosition;
  
  /** Show labels */
  showLabels?: boolean;
  
  /** On item click */
  onItemClick?: (item: NavbarItem) => void;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Mega navbar props
 */
export interface IMegaNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navbar items */
  items: NavbarItem[];
  
  /** Logo */
  logo?: ReactNode;
  
  /** User info */
  user?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Navbar variant */
  variant?: ExtendedNavbarVariant;
  
  /** Navbar size */
  size?: ExtendedNavbarSize;
  
  /** Navbar position */
  position?: ExtendedNavbarPosition;
  
  /** Navbar configuration */
  config?: ExtendedNavbarConfig;
  
  /** Dropdown content */
  dropdownContent?: Record<string, ReactNode>;
  
  /** On item click */
  onItemClick?: (item: NavbarItem) => void;
  
  /** On search */
  onSearch?: (query: string) => void;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Centered navbar props
 */
export interface ICenteredNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navbar items */
  items: NavbarItem[];
  
  /** Logo */
  logo?: ReactNode;
  
  /** Navbar variant */
  variant?: ExtendedNavbarVariant;
  
  /** Navbar size */
  size?: ExtendedNavbarSize;
  
  /** Navbar position */
  position?: ExtendedNavbarPosition;
  
  /** Navbar configuration */
  config?: ExtendedNavbarConfig;
  
  /** On item click */
  onItemClick?: (item: NavbarItem) => void;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Minimal navbar props
 */
export interface IMinimalNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Logo */
  logo?: ReactNode;
  
  /** Action items */
  actions?: NavbarItem[];
  
  /** Navbar variant */
  variant?: ExtendedNavbarVariant;
  
  /** Navbar size */
  size?: ExtendedNavbarSize;
  
  /** Navbar position */
  position?: ExtendedNavbarPosition;
  
  /** Navbar configuration */
  config?: ExtendedNavbarConfig;
  
  /** On action click */
  onActionClick?: (item: NavbarItem) => void;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Sticky navbar props
 */
export interface IStickyNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navbar items */
  items: NavbarItem[];
  
  /** Logo */
  logo?: ReactNode;
  
  /** User info */
  user?: {
    name: string;
    avatar?: string;
    role?: string;
  };
  
  /** Search placeholder */
  searchPlaceholder?: string;
  
  /** Navbar variant */
  variant?: ExtendedNavbarVariant;
  
  /** Navbar size */
  size?: ExtendedNavbarSize;
  
  /** Navbar configuration */
  config?: ExtendedNavbarConfig;
  
  /** Scroll threshold */
  scrollThreshold?: number;
  
  /** On scroll change */
  onScrollChange?: (isSticky: boolean) => void;
  
  /** On item click */
  onItemClick?: (item: NavbarItem) => void;
  
  /** On search */
  onSearch?: (query: string) => void;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Extended navbar state
 */
export interface IExtendedNavbarState {
  /** Is collapsed */
  collapsed: boolean;
  /** Is mobile menu open */
  mobileMenuOpen: boolean;
  /** Search query */
  searchQuery: string;
  /** Active dropdown */
  activeDropdown: string | null;
  /** Is scrolled */
  isScrolled: boolean;
}
