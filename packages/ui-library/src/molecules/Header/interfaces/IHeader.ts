/**
 * Header Component Interface
 * 
 * Enterprise-grade interface for header component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Header navigation item interface
 */
export interface HeaderNavigationItem {
  /** Item ID */
  id: string;
  /** Item label */
  label: string;
  /** Item icon */
  icon?: ReactNode;
  /** Item badge */
  badge?: ReactNode;
  /** Item is active */
  active?: boolean;
  /** Item is disabled */
  disabled?: boolean;
  /** Item URL */
  url?: string;
  /** Item onClick handler */
  onClick?: () => void;
  /** Item children */
  children?: HeaderNavigationItem[];
  /** Item level */
  level?: number;
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * Header user interface
 */
export interface HeaderUser {
  /** User ID */
  id: string;
  /** User name */
  name: string;
  /** User email */
  email?: string;
  /** User avatar */
  avatar?: string;
  /** User is verified */
  isVerified?: boolean;
  /** User status */
  status?: 'online' | 'offline' | 'away' | 'busy';
  /** User role */
  role?: string;
  /** User metadata */
  metadata?: Record<string, any>;
}

/**
 * Header action interface
 */
export interface HeaderAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action icon */
  icon?: ReactNode;
  /** Action type */
  type?: 'button' | 'link' | 'menu';
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  /** Action is disabled */
  disabled?: boolean;
  /** Action is loading */
  loading?: boolean;
  /** Action onClick handler */
  onClick?: () => void;
  /** Action URL */
  url?: string;
  /** Action badge */
  badge?: ReactNode;
  /** Action metadata */
  metadata?: Record<string, any>;
}

/**
 * Header variant types
 */
export type HeaderVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Header layout types
 */
export type HeaderLayout = 'default' | 'centered' | 'split' | 'stacked';

/**
 * Header size types
 */
export type HeaderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Header component props interface
 */
export interface IHeaderProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Header variant for visual styling */
  variant?: HeaderVariant;
  /** Header size for responsive design */
  size?: HeaderSize;
  /** Header layout type */
  layout?: HeaderLayout;
  /** Header is bordered */
  bordered?: boolean;
  /** Header is disabled */
  disabled?: boolean;
  /** Header is readonly */
  readonly?: boolean;
  /** Header is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show logo */
  showLogo?: boolean;
  /** Show title */
  showTitle?: boolean;
  /** Show navigation */
  showNavigation?: boolean;
  /** Show user */
  showUser?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Show search */
  showSearch?: boolean;
  /** Show notifications */
  showNotifications?: boolean;
  /** Is sticky */
  sticky?: boolean;
  /** Is fixed */
  fixed?: boolean;
  /** Header height */
  height?: number | string;
  /** Header title */
  title?: string;
  /** Header subtitle */
  subtitle?: string;
  /** Header logo */
  logo?: ReactNode;
  /** Header user */
  user?: HeaderUser;
  /** Navigation items */
  navigation?: HeaderNavigationItem[];
  /** Actions */
  actions?: HeaderAction[];
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Notification count */
  notificationCount?: number;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Header onLogoClick handler */
  onLogoClick?: () => void;
  /** Header onUserClick handler */
  onUserClick?: () => void;
  /** Header onSearch handler */
  onSearch?: (query: string) => void;
  /** Header onNotificationClick handler */
  onNotificationClick?: () => void;
  /** Header onNavigationClick handler */
  onNavigationClick?: (item: HeaderNavigationItem) => void;
  /** Header onClick handler */
  onClick?: () => void;
  /** Logo render */
  logoRender?: () => ReactNode;
  /** User render */
  userRender?: (user: HeaderUser) => ReactNode;
  /** Navigation render */
  navigationRender?: (items: HeaderNavigationItem[]) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: HeaderAction[]) => ReactNode;
  /** Search render */
  searchRender?: () => ReactNode;
  /** Notifications render */
  notificationsRender?: (count: number) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom header ID */
  id?: string;
  /** Header aria label for accessibility */
  ariaLabel?: string;
  /** Header aria described by */
  ariaDescribedBy?: string;
  /** Header aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Header style configuration interface
 */
export interface IHeaderStyleConfig {
  /** Header variant */
  variant?: HeaderVariant;
  /** Header size */
  size?: HeaderSize;
  /** Header layout type */
  layout?: HeaderLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Sticky modifier */
  sticky?: boolean;
  /** Fixed modifier */
  fixed?: boolean;
  /** Has logo modifier */
  hasLogo?: boolean;
  /** Has title modifier */
  hasTitle?: boolean;
  /** Has navigation modifier */
  hasNavigation?: boolean;
  /** Has user modifier */
  hasUser?: boolean;
  /** Has actions modifier */
  hasActions?: boolean;
  /** Has search modifier */
  hasSearch?: boolean;
  /** Has notifications modifier */
  hasNotifications?: boolean;
  /** Header height */
  height?: number | string;
}

/**
 * Header component state interface
 */
export interface IHeaderState {
  /** Whether header is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Search query */
  searchQuery: string;
  /** Active navigation item */
  activeNavigationItem?: HeaderNavigationItem;
  /** User menu open */
  userMenuOpen: boolean;
  /** Notification panel open */
  notificationPanelOpen: boolean;
  /** Error state */
  error?: Error;
}

export default IHeaderProps;
