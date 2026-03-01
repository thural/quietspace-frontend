/**
 * Sidebar Component Interface
 * 
 * Enterprise-grade interface for sidebar component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Sidebar item interface
 */
export interface SidebarItem {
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
  /** Item is expanded */
  expanded?: boolean;
  /** Item children */
  children?: SidebarItem[];
  /** Item URL */
  url?: string;
  /** Item onClick handler */
  onClick?: () => void;
  /** Item onToggle handler */
  onToggle?: () => void;
  /** Item level */
  level?: number;
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * Sidebar section interface
 */
export interface SidebarSection {
  /** Section ID */
  id: string;
  /** Section title */
  title?: string;
  /** Section icon */
  icon?: ReactNode;
  /** Section items */
  items?: SidebarItem[];
  /** Section is collapsible */
  collapsible?: boolean;
  /** Section is collapsed */
  collapsed?: boolean;
  /** Section onToggle handler */
  onToggle?: () => void;
  /** Section badge */
  badge?: ReactNode;
  /** Section metadata */
  metadata?: Record<string, any>;
}

/**
 * Sidebar variant types
 */
export type SidebarVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Sidebar layout types
 */
export type SidebarLayout = 'vertical' | 'horizontal' | 'compact' | 'expanded';

/**
 * Sidebar position types
 */
export type SidebarPosition = 'left' | 'right' | 'top' | 'bottom';

/**
 * Sidebar component props interface
 */
export interface ISidebarProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Sidebar variant for visual styling */
  variant?: SidebarVariant;
  /** Sidebar size for responsive design */
  size?: ComponentSize;
  /** Sidebar layout type */
  layout?: SidebarLayout;
  /** Sidebar position */
  position?: SidebarPosition;
  /** Sidebar is bordered */
  bordered?: boolean;
  /** Sidebar is disabled */
  disabled?: boolean;
  /** Sidebar is readonly */
  readonly?: boolean;
  /** Sidebar is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Show footer */
  showFooter?: boolean;
  /** Show search */
  showSearch?: boolean;
  /** Show toggle button */
  showToggle?: boolean;
  /** Show collapse button */
  showCollapse?: boolean;
  /** Is collapsed */
  collapsed?: boolean;
  /** Is fixed */
  fixed?: boolean;
  /** Is sticky */
  sticky?: boolean;
  /** Sidebar width */
  width?: number | string;
  /** Sidebar sections */
  sections?: SidebarSection[];
  /** Default sections */
  defaultSections?: SidebarSection[];
  /** Sidebar items */
  items?: SidebarItem[];
  /** Default items */
  defaultItems?: SidebarItem[];
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Sidebar onToggle handler */
  onToggle?: (collapsed: boolean) => void;
  /** Sidebar onSearch handler */
  onSearch?: (query: string) => void;
  /** Sidebar onItemClick handler */
  onItemClick?: (item: SidebarItem) => void;
  /** Sidebar onSectionToggle handler */
  onSectionToggle?: (section: SidebarSection) => void;
  /** Sidebar onClick handler */
  onClick?: () => void;
  /** Header render */
  headerRender?: () => ReactNode;
  /** Footer render */
  footerRender?: () => ReactNode;
  /** Search render */
  searchRender?: () => ReactNode;
  /** Item render */
  itemRender?: (item: SidebarItem, index: number) => ReactNode;
  /** Section render */
  sectionRender?: (section: SidebarSection, index: number) => ReactNode;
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
  /** Custom sidebar ID */
  id?: string;
  /** Sidebar aria label for accessibility */
  ariaLabel?: string;
  /** Sidebar aria described by */
  ariaDescribedBy?: string;
  /** Sidebar aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Sidebar style configuration interface
 */
export interface ISidebarStyleConfig {
  /** Sidebar variant */
  variant?: SidebarVariant;
  /** Sidebar size */
  size?: ComponentSize;
  /** Sidebar layout type */
  layout?: SidebarLayout;
  /** Sidebar position */
  position?: SidebarPosition;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Collapsed modifier */
  collapsed?: boolean;
  /** Fixed modifier */
  fixed?: boolean;
  /** Sticky modifier */
  sticky?: boolean;
  /** Has sections modifier */
  hasSections?: boolean;
  /** Has items modifier */
  hasItems?: boolean;
  /** Has search modifier */
  hasSearch?: boolean;
}

/**
 * Sidebar component state interface
 */
export interface ISidebarState {
  /** Whether sidebar is mounted */
  isMounted: boolean;
  /** Current sections */
  sections: SidebarSection[];
  /** Current items */
  items: SidebarItem[];
  /** Is collapsed */
  collapsed: boolean;
  /** Is loading */
  loading: boolean;
  /** Search query */
  searchQuery: string;
  /** Active item */
  activeItem?: SidebarItem;
  /** Active section */
  activeSection?: SidebarSection;
  /** Error state */
  error?: Error;
}

export default ISidebarProps;
