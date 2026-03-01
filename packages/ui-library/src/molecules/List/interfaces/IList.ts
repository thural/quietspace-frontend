/**
 * List Component Interface
 * 
 * Enterprise-grade interface for list component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * List variant types
 */
export type ListVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * List layout types
 */
export type ListLayout = 'vertical' | 'horizontal' | 'grid' | 'masonry';

/**
 * List item interface
 */
export interface IListItem {
  /** Item key */
  key: string;
  /** Item content */
  content: ReactNode;
  /** Item title */
  title?: ReactNode;
  /** Item description */
  description?: ReactNode;
  /** Item avatar or icon */
  avatar?: ReactNode;
  /** Item actions */
  actions?: ReactNode[];
  /** Item is disabled */
  disabled?: boolean;
  /** Item is selected */
  selected?: boolean;
  /** Item is loading */
  loading?: boolean;
  /** Item onClick handler */
  onClick?: (item: IListItem) => void;
  /** Item onAction handler */
  onAction?: (action: ReactNode, item: IListItem) => void;
  /** Item className */
  className?: string;
  /** Item data */
  data?: Record<string, unknown>;
}

/**
 * List pagination interface
 */
export interface IListPagination {
  /** Current page */
  current: number;
  /** Page size */
  pageSize: number;
  /** Total items */
  total: number;
  /** Show size changer */
  showSizeChanger?: boolean;
  /** Show quick jumper */
  showQuickJumper?: boolean;
  /** Show total */
  showTotal?: boolean;
  /** Page size options */
  pageSizeOptions?: number[];
  /** Page change handler */
  onChange?: (page: number, pageSize: number) => void;
  /** Size change handler */
  onSizeChange?: (current: number, size: number) => void;
}

/**
 * List component props interface
 */
export interface IListProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** List items */
  items: IListItem[];
  /** List variant for visual styling */
  variant?: ListVariant;
  /** List size for responsive design */
  size?: ComponentSize;
  /** List layout */
  layout?: ListLayout;
  /** List is bordered */
  bordered?: boolean;
  /** List is striped */
  striped?: boolean;
  /** List is hoverable */
  hoverable?: boolean;
  /** List is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Empty message */
  emptyMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Header content */
  header?: ReactNode;
  /** Show footer */
  showFooter?: boolean;
  /** Footer content */
  footer?: ReactNode;
  /** Grid columns for grid layout */
  gridColumns?: number;
  /** Grid gap for grid layout */
  gridGap?: string;
  /** List is disabled */
  disabled?: boolean;
  /** Pagination */
  pagination?: IListPagination | false;
  /** Virtual scroll for large lists */
  virtual?: boolean;
  /** Virtual scroll height */
  virtualHeight?: number;
  /** Item click handler */
  onItemClick?: (item: IListItem) => void;
  /** Item action handler */
  onItemAction?: (action: ReactNode, item: IListItem) => void;
  /** Item render */
  itemRender?: (item: IListItem, index: number) => ReactNode;
  /** Title render */
  titleRender?: (title: ReactNode, item: IListItem) => ReactNode;
  /** Description render */
  descriptionRender?: (description: ReactNode, item: IListItem) => ReactNode;
  /** Avatar render */
  avatarRender?: (avatar: ReactNode, item: IListItem) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: ReactNode[], item: IListItem) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom list ID */
  id?: string;
  /** List aria label for accessibility */
  ariaLabel?: string;
  /** List aria described by */
  ariaDescribedBy?: string;
  /** List aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * List style configuration interface
 */
export interface IListStyleConfig {
  /** List variant */
  variant?: ListVariant;
  /** List size */
  size?: ComponentSize;
  /** List layout */
  layout?: ListLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Striped modifier */
  striped?: boolean;
  /** Hoverable modifier */
  hoverable?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Show header modifier */
  showHeader?: boolean;
  /** Show footer modifier */
  showFooter?: boolean;
  /** Grid columns modifier */
  gridColumns?: number;
  /** Grid gap modifier */
  gridGap?: string;
  /** Has pagination modifier */
  hasPagination?: boolean;
  /** Has virtual modifier */
  hasVirtual?: boolean;
}

/**
 * List component state interface
 */
export interface IListState {
  /** Whether list is mounted */
  isMounted: boolean;
  /** Selected item keys */
  selectedKeys: Set<string>;
  /** Current page */
  currentPage: number;
  /** Page size */
  pageSize: number;
}

export default IListProps;
