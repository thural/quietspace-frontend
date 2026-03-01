/**
 * Table Component Interface
 * 
 * Enterprise-grade interface for table component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Table variant types
 */
export type TableVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Table size types
 */
export type TableSize = ComponentSize;

/**
 * Table sort direction types
 */
export type TableSortDirection = 'asc' | 'desc' | null;

/**
 * Table column interface
 */
export interface ITableColumn {
  /** Column key */
  key: string;
  /** Column title */
  title: ReactNode;
  /** Column data index */
  dataIndex: string;
  /** Column width */
  width?: string | number;
  /** Column is sortable */
  sortable?: boolean;
  /** Column is filterable */
  filterable?: boolean;
  /** Column is resizable */
  resizable?: boolean;
  /** Column is fixed */
  fixed?: 'left' | 'right';
  /** Column align */
  align?: 'left' | 'center' | 'right';
  /** Column render */
  render?: (value: unknown, record: Record<string, unknown>, index: number) => ReactNode;
  /** Column sort handler */
  onSort?: (direction: TableSortDirection, column: ITableColumn) => void;
  /** Column filter handler */
  onFilter?: (value: unknown, column: ITableColumn) => void;
  /** Column className */
  className?: string;
}

/**
 * Table row interface
 */
export interface ITableRow {
  /** Row key */
  key: string;
  /** Row data */
  data: Record<string, unknown>;
  /** Row is selected */
  selected?: boolean;
  /** Row is disabled */
  disabled?: boolean;
  /** Row is expanded */
  expanded?: boolean;
  /** Row className */
  className?: string;
  /** Row onClick handler */
  onClick?: (record: Record<string, unknown>, index: number) => void;
  /** Row onExpand handler */
  onExpand?: (record: Record<string, unknown>, index: number) => void;
  /** Row onCollapse handler */
  onCollapse?: (record: Record<string, unknown>, index: number) => void;
  /** Row onSelect handler */
  onSelect?: (record: Record<string, unknown>, index: number, selected: boolean) => void;
}

/**
 * Table pagination interface
 */
export interface ITablePagination {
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
 * Table selection interface
 */
export interface ITableSelection {
  /** Selected row keys */
  selectedRowKeys: string[];
  /** Selection type */
  type?: 'checkbox' | 'radio';
  /** Get checkbox props */
  getCheckboxProps?: (record: Record<string, unknown>) => { disabled?: boolean };
  /** Selection change handler */
  onChange?: (selectedRowKeys: string[], selectedRows: Record<string, unknown>[]) => void;
}

/**
 * Table component props interface
 */
export interface ITableProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Table columns */
  columns: ITableColumn[];
  /** Table data source */
  dataSource: Record<string, unknown>[];
  /** Table variant for visual styling */
  variant?: TableVariant;
  /** Table size for responsive design */
  size?: TableSize;
  /** Table is bordered */
  bordered?: boolean;
  /** Table is striped */
  striped?: boolean;
  /** Table is hoverable */
  hoverable?: boolean;
  /** Table is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Empty message */
  emptyMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Show footer */
  showFooter?: boolean;
  /** Footer content */
  footer?: ReactNode;
  /** Row selection */
  rowSelection?: ITableSelection;
  /** Pagination */
  pagination?: ITablePagination | false;
  /** Scroll settings */
  scroll?: { x?: number | string; y?: number | string };
  /** Table is disabled */
  disabled?: boolean;
  /** Sort configuration */
  sortConfig?: { field: string; direction: TableSortDirection };
  /** Filter configuration */
  filterConfig?: Record<string, unknown[]>;
  /** Column sort handler */
  onSort?: (field: string, direction: TableSortDirection) => void;
  /** Column filter handler */
  onFilter?: (field: string, value: unknown[]) => void;
  /** Row click handler */
  onRowClick?: (record: Record<string, unknown>, index: number) => void;
  /** Row expand handler */
  onRowExpand?: (record: Record<string, unknown>, index: number) => void;
  /** Row collapse handler */
  onRowCollapse?: (record: Record<string, unknown>, index: number) => void;
  /** Row render */
  rowRender?: (record: Record<string, unknown>, index: number) => ReactNode;
  /** Header render */
  headerRender?: (columns: ITableColumn[]) => ReactNode;
  /** Cell render */
  cellRender?: (value: unknown, column: ITableColumn, record: Record<string, unknown>, index: number) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom table ID */
  id?: string;
  /** Table aria label for accessibility */
  ariaLabel?: string;
  /** Table aria described by */
  ariaDescribedBy?: string;
  /** Table aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Table style configuration interface
 */
export interface ITableStyleConfig {
  /** Table variant */
  variant?: TableVariant;
  /** Table size */
  size?: TableSize;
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
  /** Has selection modifier */
  hasSelection?: boolean;
  /** Has pagination modifier */
  hasPagination?: boolean;
  /** Has scroll modifier */
  hasScroll?: boolean;
}

/**
 * Table component state interface
 */
export interface ITableState {
  /** Whether table is mounted */
  isMounted: boolean;
  /** Sort configuration */
  sortConfig: { field: string; direction: TableSortDirection };
  /** Filter configuration */
  filterConfig: Record<string, unknown[]>;
  /** Selected row keys */
  selectedRowKeys: Set<string>;
  /** Expanded row keys */
  expandedRowKeys: Set<string>;
  /** Current page */
  currentPage: number;
  /** Page size */
  pageSize: number;
}

export default ITableProps;
