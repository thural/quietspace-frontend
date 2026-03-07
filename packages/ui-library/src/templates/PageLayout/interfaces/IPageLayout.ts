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
 * Page Layout Props Interface
 */
export interface IPageLayoutProps extends BaseComponentProps {
  /** Header content */
  header?: ReactNode;
  /** Sidebar content */
  sidebar?: ReactNode;
  /** Main content area */
  children: ReactNode;
  /** Footer content */
  footer?: ReactNode;
  /** Layout variant */
  variant?: 'default' | 'sidebar' | 'centered' | 'fluid';
  /** Whether to show header */
  showHeader?: boolean;
  /** Whether to show sidebar */
  showSidebar?: boolean;
  /** Whether to show footer */
  showFooter?: boolean;
  /** Sidebar position */
  sidebarPosition?: 'left' | 'right';
  /** Sidebar width */
  sidebarWidth?: string;
  /** Content padding */
  contentPadding?: string;
  /** Whether layout is fullscreen */
  fullscreen?: boolean;
}

/**
 * Page Layout State Interface
 */
export interface IPageLayoutState {
  /** Whether sidebar is collapsed */
  isSidebarCollapsed: boolean;
  /** Mobile sidebar visibility */
  isMobileSidebarOpen: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}
