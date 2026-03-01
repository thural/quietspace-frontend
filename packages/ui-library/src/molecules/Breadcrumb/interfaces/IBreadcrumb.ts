/**
 * Breadcrumb Component Interface
 * 
 * Enterprise-grade interface for breadcrumb component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Breadcrumb variant types
 */
export type BreadcrumbVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Breadcrumb separator types
 */
export type BreadcrumbSeparator = 'arrow' | 'slash' | 'dot' | 'chevron' | 'custom';

/**
 * Breadcrumb item interface
 */
export interface IBreadcrumbItem {
  /** Item key */
  key: string;
  /** Item label */
  label: ReactNode;
  /** Item href */
  href?: string;
  /** Item is disabled */
  disabled?: boolean;
  /** Item is active */
  active?: boolean;
  /** Item icon */
  icon?: ReactNode;
  /** Item onClick handler */
  onClick?: () => void;
  /** Item custom content */
  content?: ReactNode;
}

/**
 * Breadcrumb component props interface
 */
export interface IBreadcrumbProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Breadcrumb items */
  items: IBreadcrumbItem[];
  /** Breadcrumb variant for visual styling */
  variant?: BreadcrumbVariant;
  /** Breadcrumb size for responsive design */
  size?: ComponentSize;
  /** Breadcrumb separator */
  separator?: BreadcrumbSeparator;
  /** Custom separator */
  customSeparator?: ReactNode;
  /** Breadcrumb is disabled */
  disabled?: boolean;
  /** Show home icon */
  showHome?: boolean;
  /** Home icon */
  homeIcon?: ReactNode;
  /** Home href */
  homeHref?: string;
  /** Max items to display */
  maxItems?: number;
  /** Show ellipsis for overflow */
  showEllipsis?: boolean;
  /** Breadcrumb item render */
  itemRender?: (item: IBreadcrumbItem, index: number) => ReactNode;
  /** Breadcrumb separator render */
  separatorRender?: (index: number) => ReactNode;
  /** Breadcrumb change handler */
  onChange?: (item: IBreadcrumbItem, index: number) => void;
  /** Breadcrumb home click handler */
  onHomeClick?: () => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom breadcrumb ID */
  id?: string;
  /** Breadcrumb aria label for accessibility */
  ariaLabel?: string;
  /** Breadcrumb aria described by */
  ariaDescribedBy?: string;
  /** Breadcrumb aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Breadcrumb style configuration interface
 */
export interface IBreadcrumbStyleConfig {
  /** Breadcrumb variant */
  variant?: BreadcrumbVariant;
  /** Breadcrumb size */
  size?: ComponentSize;
  /** Disabled modifier */
  disabled?: boolean;
  /** Separator type */
  separator?: BreadcrumbSeparator;
  /** Show home modifier */
  showHome?: boolean;
  /** Max items modifier */
  maxItems?: number;
}

/**
 * Breadcrumb component state interface
 */
export interface IBreadcrumbState {
  /** Whether breadcrumb is mounted */
  isMounted: boolean;
  /** Display items (after truncation) */
  displayItems: IBreadcrumbItem[];
  /** Has overflow */
  hasOverflow: boolean;
}

export default IBreadcrumbProps;
