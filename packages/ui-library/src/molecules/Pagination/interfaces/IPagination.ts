/**
 * Pagination Component Interface
 * 
 * Enterprise-grade interface for pagination component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Pagination variant types
 */
export type PaginationVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Pagination size types
 */
export type PaginationSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Pagination item type
 */
export type PaginationItemType = 'page' | 'prev' | 'next' | 'first' | 'last' | 'ellipsis' | 'info';

/**
 * Pagination item interface
 */
export interface IPaginationItem {
  /** Item type */
  type: PaginationItemType;
  /** Item value */
  value?: number | string;
  /** Item label */
  label?: ReactNode;
  /** Item is disabled */
  disabled?: boolean;
  /** Item is active */
  active?: boolean;
  /** Item href */
  href?: string;
  /** Item custom content */
  content?: ReactNode;
}

/**
 * Pagination component props interface
 */
export interface IPaginationProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Current page number */
  current?: number;
  /** Total number of pages */
  total: number;
  /** Default current page */
  defaultCurrent?: number;
  /** Default page size */
  defaultPageSize?: number;
  /** Page size */
  pageSize?: number;
  /** Show page size changer */
  showSizeChanger?: boolean;
  /** Show quick jumper */
  showQuickJumper?: boolean;
  /** Show total items */
  showTotal?: boolean;
  /** Show title */
  showTitle?: boolean;
  /** Show first and last buttons */
  showFirstLast?: boolean;
  /** Show prev and next buttons */
  showPrevNext?: boolean;
  /** Show ellipsis */
  showEllipsis?: boolean;
  /** Pagination variant for visual styling */
  variant?: PaginationVariant;
  /** Pagination size for responsive design */
  size?: PaginationSize;
  /** Pagination is disabled */
  disabled?: boolean;
  /** Pagination is simple */
  simple?: boolean;
  /** Pagination item render */
  itemRender?: (
    page: number,
    type: PaginationItemType,
    element: ReactNode
  ) => ReactNode;
  /** Pagination change handler */
  onChange?: (page: number, pageSize: number) => void;
  /** Pagination show size change handler */
  onShowSizeChange?: (current: number, size: number) => void;
  /** Pagination total render */
  totalRender?: (total: number, range: [number, number]) => ReactNode;
  /** Pagination page size options */
  pageSizeOptions?: number[];
  /** Pagination locale */
  locale?: {
    items_per_page: string;
    jump_to: string;
    page: string;
    prev_page: string;
    next_page: string;
    prev_5: string;
    next_5: string;
    prev_3: string;
    next_3: string;
  };
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom pagination ID */
  id?: string;
  /** Pagination aria label for accessibility */
  ariaLabel?: string;
  /** Pagination aria described by */
  ariaDescribedBy?: string;
  /** Pagination aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Pagination style configuration interface
 */
export interface IPaginationStyleConfig {
  /** Pagination variant */
  variant?: PaginationVariant;
  /** Pagination size */
  size?: PaginationSize;
  /** Disabled modifier */
  disabled?: boolean;
  /** Simple modifier */
  simple?: boolean;
  /** Show size changer modifier */
  showSizeChanger?: boolean;
  /** Show quick jumper modifier */
  showQuickJumper?: boolean;
  /** Show total modifier */
  showTotal?: boolean;
}

/**
 * Pagination component state interface
 */
export interface IPaginationState {
  /** Whether pagination is mounted */
  isMounted: boolean;
  /** Current page */
  current: number;
  /** Page size */
  pageSize: number;
  /** Input value for quick jumper */
  inputValue: string;
  /** Pagination items */
  items: IPaginationItem[];
}

export default IPaginationProps;
