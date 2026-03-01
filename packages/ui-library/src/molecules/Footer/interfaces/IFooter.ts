/**
 * Footer Component Interface
 * 
 * Enterprise-grade interface for footer component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Footer navigation item interface
 */
export interface FooterNavigationItem {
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
  children?: FooterNavigationItem[];
  /** Item level */
  level?: number;
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * Footer social link interface
 */
export interface FooterSocialLink {
  /** Link ID */
  id: string;
  /** Link label */
  label: string;
  /** Link icon */
  icon?: ReactNode;
  /** Link URL */
  url: string;
  /** Link is external */
  external?: boolean;
  /** Link onClick handler */
  onClick?: () => void;
  /** Link metadata */
  metadata?: Record<string, any>;
}

/**
 * Footer section interface
 */
export interface FooterSection {
  /** Section ID */
  id: string;
  /** Section title */
  title?: string;
  /** Section items */
  items?: FooterNavigationItem[];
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
 * Footer variant types
 */
export type FooterVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Footer layout types
 */
export type FooterLayout = 'default' | 'centered' | 'split' | 'stacked';

/**
 * Footer component props interface
 */
export interface IFooterProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Footer variant for visual styling */
  variant?: FooterVariant;
  /** Footer size for responsive design */
  size?: ComponentSize;
  /** Footer layout type */
  layout?: FooterLayout;
  /** Footer is bordered */
  bordered?: boolean;
  /** Footer is disabled */
  disabled?: boolean;
  /** Footer is readonly */
  readonly?: boolean;
  /** Footer is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show logo */
  showLogo?: boolean;
  /** Show title */
  showTitle?: boolean;
  /** Show navigation */
  showNavigation?: boolean;
  /** Show social links */
  showSocialLinks?: boolean;
  /** Show copyright */
  showCopyright?: boolean;
  /** Show back to top */
  showBackToTop?: boolean;
  /** Is sticky */
  sticky?: boolean;
  /** Is fixed */
  fixed?: boolean;
  /** Footer height */
  height?: number | string;
  /** Footer title */
  title?: string;
  /** Footer subtitle */
  subtitle?: string;
  /** Footer logo */
  logo?: ReactNode;
  /** Footer sections */
  sections?: FooterSection[];
  /** Navigation items */
  navigation?: FooterNavigationItem[];
  /** Social links */
  socialLinks?: FooterSocialLink[];
  /** Copyright text */
  copyright?: string;
  /** Back to top label */
  backToTopLabel?: string;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Footer onLogoClick handler */
  onLogoClick?: () => void;
  /** Footer onBackToTopClick handler */
  onBackToTopClick?: () => void;
  /** Footer onNavigationClick handler */
  onNavigationClick?: (item: FooterNavigationItem) => void;
  /** Footer onSocialLinkClick handler */
  onSocialLinkClick?: (link: FooterSocialLink) => void;
  /** Footer onClick handler */
  onClick?: () => void;
  /** Logo render */
  logoRender?: () => ReactNode;
  /** Title render */
  titleRender?: () => ReactNode;
  /** Navigation render */
  navigationRender?: (items: FooterNavigationItem[]) => ReactNode;
  /** Social links render */
  socialLinksRender?: (links: FooterSocialLink[]) => ReactNode;
  /** Copyright render */
  copyrightRender?: () => ReactNode;
  /** Back to top render */
  backToTopRender?: () => ReactNode;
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
  /** Custom footer ID */
  id?: string;
  /** Footer aria label for accessibility */
  ariaLabel?: string;
  /** Footer aria described by */
  ariaDescribedBy?: string;
  /** Footer aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Footer style configuration interface
 */
export interface IFooterStyleConfig {
  /** Footer variant */
  variant?: FooterVariant;
  /** Footer size */
  size?: ComponentSize;
  /** Footer layout type */
  layout?: FooterLayout;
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
  /** Has social links modifier */
  hasSocialLinks?: boolean;
  /** Has copyright modifier */
  hasCopyright?: boolean;
  /** Has back to top modifier */
  hasBackToTop?: boolean;
  /** Footer height */
  height?: number | string;
}

/**
 * Footer component state interface
 */
export interface IFooterState {
  /** Whether footer is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Active navigation item */
  activeNavigationItem?: FooterNavigationItem;
  /** Active section */
  activeSection?: FooterSection;
  /** Scroll position */
  scrollPosition: number;
  /** Show back to top button */
  showBackToTopButton: boolean;
  /** Error state */
  error?: Error;
}

export default IFooterProps;
