import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';

/**
 * Page Layout Props Interface
 */
export interface IPageLayoutProps extends BaseComponentProps {
  /** Header content or configuration */
  header?: ReactNode | IPageLayoutHeader;
  /** Sidebar content or configuration */
  sidebar?: ReactNode | IPageLayoutSidebar;
  /** Main content area */
  children: ReactNode;
  /** Footer content or configuration */
  footer?: ReactNode | IPageLayoutFooter;
  /** Layout variant */
  variant?: 'default' | 'sidebar' | 'centered' | 'fluid' | 'minimal';
  /** Whether to show header */
  showHeader?: boolean;
  /** Whether to show sidebar */
  showSidebar?: boolean;
  /** Whether to show footer */
  showFooter?: boolean;
  /** Sidebar position */
  sidebarPosition?: 'left' | 'right';
  /** Sidebar width */
  sidebarWidth?: string | number;
  /** Content padding */
  contentPadding?: ComponentSize | string;
  /** Whether layout is fullscreen */
  fullscreen?: boolean;
  /** Whether sidebar is collapsible */
  collapsibleSidebar?: boolean;
  /** Whether sidebar is collapsed by default */
  defaultSidebarCollapsed?: boolean;
  /** Whether to show mobile overlay when sidebar is open */
  mobileOverlay?: boolean;
  /** Breakpoint for mobile behavior */
  mobileBreakpoint?: number;
  /** Callback when sidebar toggle changes */
  onSidebarToggle?: (collapsed: boolean) => void;
  /** Callback when mobile sidebar opens/closes */
  onMobileSidebarChange?: (open: boolean) => void;
}

/**
 * Page Layout State Interface
 */
export interface IPageLayoutState {
  /** Whether sidebar is collapsed */
  isSidebarCollapsed: boolean;
  /** Mobile sidebar visibility */
  isMobileSidebarOpen: boolean;
  /** Whether component is mounted */
  mounted: boolean;
  /** Current viewport width */
  viewportWidth: number;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}

/**
 * Header Configuration Interface
 */
export interface IPageLayoutHeader {
  /** Header content */
  content?: ReactNode;
  /** Header height */
  height?: string | number;
  /** Whether header is sticky */
  sticky?: boolean;
  /** Whether header has shadow */
  shadow?: boolean;
  /** Header background color */
  background?: string;
  /** Header z-index */
  zIndex?: number;
  /** Custom header styles */
  className?: string;
}

/**
 * Sidebar Configuration Interface
 */
export interface IPageLayoutSidebar {
  /** Sidebar content */
  content?: ReactNode;
  /** Sidebar width */
  width?: string | number;
  /** Whether sidebar is collapsible */
  collapsible?: boolean;
  /** Whether sidebar is collapsed by default */
  defaultCollapsed?: boolean;
  /** Sidebar position */
  position?: 'left' | 'right';
  /** Sidebar background color */
  background?: string;
  /** Whether sidebar has shadow */
  shadow?: boolean;
  /** Sidebar z-index */
  zIndex?: number;
  /** Custom sidebar styles */
  className?: string;
}

/**
 * Footer Configuration Interface
 */
export interface IPageLayoutFooter {
  /** Footer content */
  content?: ReactNode;
  /** Footer height */
  height?: string | number;
  /** Whether footer is sticky */
  sticky?: boolean;
  /** Footer position */
  position?: 'bottom' | 'fixed';
  /** Footer background color */
  background?: string;
  /** Whether footer has shadow */
  shadow?: boolean;
  /** Footer z-index */
  zIndex?: number;
  /** Custom footer styles */
  className?: string;
}

/**
 * Layout Variants
 */
export type PageLayoutVariant = 'default' | 'sidebar' | 'centered' | 'fluid' | 'minimal';

/**
 * Sidebar Positions
 */
export type SidebarPosition = 'left' | 'right';

/**
 * Content Padding Options
 */
export type ContentPadding = ComponentSize | string;

/**
 * Default values for PageLayout
 */
export const PAGE_LAYOUT_DEFAULTS = {
  variant: 'default' as PageLayoutVariant,
  showHeader: true,
  showSidebar: false,
  showFooter: true,
  sidebarPosition: 'left' as SidebarPosition,
  sidebarWidth: '280px',
  contentPadding: 'lg' as ComponentSize,
  fullscreen: false,
  collapsibleSidebar: true,
  defaultSidebarCollapsed: false,
  mobileOverlay: true,
  mobileBreakpoint: 768
};

/**
 * Theme tokens for PageLayout
 */
export interface IPageLayoutThemeTokens extends ThemeTokens {
  /** Layout-specific spacing */
  layout?: {
    headerHeight?: string;
    sidebarWidth?: string;
    footerHeight?: string;
    contentPadding?: string;
  };
  /** Layout-specific colors */
  layoutColors?: {
    headerBackground?: string;
    sidebarBackground?: string;
    footerBackground?: string;
    overlayBackground?: string;
  };
  /** Layout-specific shadows */
  layoutShadows?: {
    headerShadow?: string;
    sidebarShadow?: string;
    footerShadow?: string;
  };
}
