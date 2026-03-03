/**
 * Enhanced Navbar Interfaces
 * 
 * TypeScript interfaces for enhanced navbar components
 * with multi-section navigation, search integration, and tooltips.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { HeaderNavigationItem, HeaderUser, HeaderAction } from '../Header/interfaces/IHeader';

/**
 * Enhanced navbar section types
 */
export type NavbarSection = 'brand' | 'navigation' | 'search' | 'actions' | 'user' | 'notifications';

/**
 * Search configuration
 */
export interface NavbarSearchConfig {
  /** Search placeholder text */
  placeholder?: string;
  /** Search input width */
  width?: 'sm' | 'md' | 'lg' | 'full';
  /** Show search suggestions */
  showSuggestions?: boolean;
  /** Search suggestions */
  suggestions?: NavbarSearchSuggestion[];
  /** Search debounce time in ms */
  debounceTime?: number;
  /** Minimum search query length */
  minQueryLength?: number;
  /** Show recent searches */
  showRecentSearches?: boolean;
  /** Recent searches */
  recentSearches?: string[];
  /** Maximum recent searches to show */
  maxRecentSearches?: number;
  /** Search on enter key only */
  searchOnEnter?: boolean;
  /** Clear search on selection */
  clearOnSelection?: boolean;
}

/**
 * Search suggestion interface
 */
export interface NavbarSearchSuggestion {
  /** Suggestion ID */
  id: string;
  /** Suggestion text */
  text: string;
  /** Suggestion type */
  type: 'item' | 'category' | 'action';
  /** Suggestion icon */
  icon?: ReactNode;
  /** Suggestion description */
  description?: string;
  /** Suggestion URL */
  url?: string;
  /** Suggestion onClick handler */
  onClick?: (suggestion: NavbarSearchSuggestion) => void;
  /** Suggestion metadata */
  metadata?: Record<string, any>;
}

/**
 * Tooltip configuration
 */
export interface NavbarTooltipConfig {
  /** Tooltip position */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** Tooltip trigger */
  trigger?: 'hover' | 'click' | 'focus';
  /** Tooltip delay in ms */
  delay?: number;
  /** Tooltip arrow */
  arrow?: boolean;
  /** Tooltip max width */
  maxWidth?: string;
  /** Tooltip theme */
  theme?: 'light' | 'dark' | 'auto';
}

/**
 * Navigation section configuration
 */
export interface NavbarNavigationSection {
  /** Section ID */
  id: string;
  /** Section title */
  title?: string;
  /** Section items */
  items: HeaderNavigationItem[];
  /** Section layout */
  layout?: 'horizontal' | 'vertical' | 'dropdown';
  /** Section variant */
  variant?: 'default' | 'pills' | 'tabs' | 'underline';
  /** Section spacing */
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  /** Section responsive behavior */
  responsive?: {
    mobile?: 'collapse' | 'hide' | 'stack';
    tablet?: 'collapse' | 'hide' | 'stack';
  };
  /** Section tooltip configuration */
  tooltip?: NavbarTooltipConfig;
}

/**
 * Enhanced navbar props
 */
export interface IEnhancedNavbarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navbar sections configuration */
  sections: Partial<Record<NavbarSection, boolean | NavbarNavigationSection>>;
  
  /** Brand/logo configuration */
  brand?: {
    logo?: ReactNode;
    title?: string;
    subtitle?: string;
    url?: string;
    onClick?: () => void;
  };
  
  /** Search configuration */
  search?: NavbarSearchConfig;
  
  /** User configuration */
  user?: HeaderUser;
  
  /** Actions configuration */
  actions?: HeaderAction[];
  
  /** Notifications configuration */
  notifications?: {
    count?: number;
    items?: NavbarNotification[];
    showBadge?: boolean;
    showPanel?: boolean;
    maxItems?: number;
    markAsReadOnView?: boolean;
  };
  
  /** Navbar variant */
  variant?: 'default' | 'primary' | 'secondary' | 'transparent' | 'sticky';
  
  /** Navbar size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Navbar layout */
  layout?: 'default' | 'centered' | 'justified' | 'split';
  
  /** Whether navbar is sticky */
  sticky?: boolean;
  
  /** Whether navbar is transparent */
  transparent?: boolean;
  
  /** Navbar height */
  height?: number;
  
  /** Container configuration */
  container?: {
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full';
    centered?: boolean;
    padding?: boolean;
  };
  
  /** Responsive configuration */
  responsive?: {
    mobile?: {
      layout?: 'vertical' | 'horizontal' | 'collapsible';
      hideSections?: NavbarSection[];
      showHamburger?: boolean;
    };
    tablet?: {
      layout?: 'vertical' | 'horizontal' | 'collapsible';
      hideSections?: NavbarSection[];
    };
  };
  
  /** Animation configuration */
  animations?: {
    enabled?: boolean;
    duration?: number;
    easing?: string;
    stagger?: number;
  };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Search handler */
  onSearch?: (query: string, suggestions?: NavbarSearchSuggestion[]) => void;
  
  /** Navigation item click handler */
  onNavigationClick?: (item: HeaderNavigationItem, section: NavbarSection) => void;
  
  /** Action click handler */
  onActionClick?: (action: HeaderAction) => void;
  
  /** User menu click handler */
  onUserMenuClick?: (action: string) => void;
  
  /** Notification click handler */
  onNotificationClick?: (notification: NavbarNotification) => void;
  
  /** Mobile menu toggle handler */
  onMobileMenuToggle?: (open: boolean) => void;
}

/**
 * Navbar notification interface
 */
export interface NavbarNotification {
  /** Notification ID */
  id: string;
  /** Notification title */
  title: string;
  /** Notification message */
  message?: string;
  /** Notification type */
  type?: 'info' | 'success' | 'warning' | 'error';
  /** Notification timestamp */
  timestamp?: number;
  /** Notification is read */
  read?: boolean;
  /** Notification icon */
  icon?: ReactNode;
  /** Notification URL */
  url?: string;
  /** Notification onClick handler */
  onClick?: (notification: NavbarNotification) => void;
  /** Notification metadata */
  metadata?: Record<string, any>;
}

/**
 * Enhanced navbar state
 */
export interface IEnhancedNavbarState {
  /** Current search query */
  searchQuery: string;
  /** Search suggestions */
  searchSuggestions: NavbarSearchSuggestion[];
  /** Whether search is active */
  searchActive: boolean;
  /** Whether search is loading */
  searchLoading: boolean;
  /** Mobile menu open state */
  mobileMenuOpen: boolean;
  /** User menu open state */
  userMenuOpen: boolean;
  /** Notification panel open state */
  notificationPanelOpen: boolean;
  /** Active navigation item */
  activeNavigationItem: HeaderNavigationItem | null;
  /** Active section */
  activeSection: NavbarSection | null;
  /** Scroll position */
  scrollPosition: number;
  /** Whether navbar is scrolled */
  isScrolled: boolean;
  /** Viewport width */
  viewportWidth: number;
  /** Current breakpoint */
  currentBreakpoint: 'mobile' | 'tablet' | 'desktop';
}

/**
 * Navbar search component props
 */
export interface INavbarSearchProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Search configuration */
  config: NavbarSearchConfig;
  
  /** Current search query */
  value: string;
  
  /** Whether search is active */
  active: boolean;
  
  /** Whether search is loading */
  loading: boolean;
  
  /** Search suggestions */
  suggestions: NavbarSearchSuggestion[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Value change handler */
  onChange: (value: string) => void;
  
  /** Focus handler */
  onFocus: () => void;
  
  /** Blur handler */
  onBlur: () => void;
  
  /** Search handler */
  onSearch: (query: string, suggestion?: NavbarSearchSuggestion) => void;
  
  /** Suggestion click handler */
  onSuggestionClick: (suggestion: NavbarSearchSuggestion) => void;
}

/**
 * Navbar navigation component props
 */
export interface INavbarNavigationProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Navigation section configuration */
  section: NavbarNavigationSection;
  
  /** Active item */
  activeItem?: HeaderNavigationItem;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onItemClick: (item: HeaderNavigationItem) => void;
}

/**
 * Navbar user menu component props
 */
export interface INavbarUserMenuProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** User configuration */
  user: HeaderUser;
  
  /** Whether menu is open */
  open: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Menu toggle handler */
  onToggle: (open: boolean) => void;
  
  /** Action click handler */
  onActionClick: (action: string) => void;
}

/**
 * Navbar notification panel component props
 */
export interface INavbarNotificationPanelProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Notifications configuration */
  notifications: Required<Pick<IEnhancedNavbarProps, 'notifications'>>['notifications'];
  
  /** Whether panel is open */
  open: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Panel toggle handler */
  onToggle: (open: boolean) => void;
  
  /** Notification click handler */
  onNotificationClick: (notification: NavbarNotification) => void;
}
