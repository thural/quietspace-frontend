import { ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base component props interface
 */
export interface BaseComponentProps {
  /** Theme object for styling */
  theme?: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Header navigation item interface
 */
export interface IHeaderNavItem {
  /** Unique key for the item */
  key: string;
  /** Item label */
  label: string;
  /** Navigation href */
  href?: string;
  /** Item icon */
  icon?: ReactNode;
  /** Whether item is active */
  active?: boolean;
  /** Whether item is disabled */
  disabled?: boolean;
  /** Badge count */
  badge?: number;
  /** Submenu items */
  submenu?: IHeaderNavItem[];
}

/**
 * Header user menu interface
 */
export interface IHeaderUserMenu {
  /** User name */
  name: string;
  /** User avatar */
  avatar?: string;
  /** User email */
  email?: string;
  /** Menu items */
  menuItems: IHeaderNavItem[];
}

/**
 * Header search interface
 */
export interface IHeaderSearch {
  /** Search placeholder */
  placeholder?: string;
  /** Search handler */
  onSearch?: (query: string) => void;
  /** Whether search is enabled */
  enabled?: boolean;
}

/**
 * Header Component Props Interface
 */
export interface IHeaderProps extends BaseComponentProps {
  /** Application title or logo */
  title?: string;
  /** Logo component */
  logo?: ReactNode;
  /** Navigation items */
  navigation?: IHeaderNavItem[];
  /** User menu */
  userMenu?: IHeaderUserMenu;
  /** Search configuration */
  search?: IHeaderSearch;
  /** Header variant */
  variant?: 'default' | 'minimal' | 'transparent';
  /** Whether header is sticky */
  sticky?: boolean;
  /** Whether to show shadow */
  shadow?: boolean;
  /** Header height */
  height?: number;
}

/**
 * Header Component State Interface
 */
export interface IHeaderState {
  /** Mobile menu visibility */
  isMobileMenuOpen: boolean;
  /** User menu visibility */
  isUserMenuOpen: boolean;
  /** Search visibility */
  isSearchOpen: boolean;
  /** Search query */
  searchQuery: string;
  /** Active navigation item */
  activeNavItem: string | null;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
