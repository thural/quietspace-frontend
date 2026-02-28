/**
 * DataTable Organism Interfaces
 *
 * Type definitions for the DataTable organism and its related components.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { BaseComponentProps } from '../../../utils/types';

/**
 * Data table column definition
 */
export interface IDataTableColumn<T = any> {
  /** Column key */
  key: string;
  /** Column title */
  title: string;
  /** Column alignment */
  align?: 'left' | 'center' | 'right';
  /** Column width */
  width?: string | number;
  /** Whether column is sortable */
  sortable?: boolean;
  /** Custom cell renderer */
  render?: (value: any, record: T, index: number) => ReactNode;
  /** Value formatter */
  format?: (value: any) => string;
}

/**
 * Data table selection configuration
 */
export interface IDataTableSelection {
  /** Selection type */
  type?: 'checkbox' | 'radio';
  /** Selected row keys */
  selectedRowKeys?: (string | number)[];
  /** Selection change handler */
  onChange?: (selectedRowKeys: (string | number)[], selectedRows: any[]) => void;
  /** Get checkbox props for specific row */
  getCheckboxProps?: (record: any) => { disabled?: boolean };
}

/**
 * Data table sort configuration
 */
export interface IDataTableSort {
  /** Sort field */
  field: string;
  /** Sort direction */
  direction: 'asc' | 'desc';
}

/**
 * Data table pagination configuration
 */
export interface IDataTablePagination {
  /** Current page */
  current: number;
  /** Page size */
  pageSize: number;
  /** Total number of items */
  total?: number;
  /** Show page size changer */
  showSizeChanger?: boolean;
  /** Page size options */
  pageSizeOptions?: number[];
  /** Page change handler */
  onChange?: (page: number, pageSize: number) => void;
}

/**
 * Data table filter configuration
 */
export interface IDataTableFilter {
  /** Filter key */
  key: string;
  /** Filter label */
  label: string;
  /** Filter type */
  type: 'text' | 'select' | 'date' | 'number';
  /** Current filter value */
  value?: any;
  /** Filter options for select type */
  options?: Array<{ value: string; label: string }>;
  /** Filter change handler */
  onChange?: (value: any) => void;
}

/**
 * Data table export configuration
 */
export interface IDataTableExport {
  /** Export formats */
  formats: string[];
  /** Export data (defaults to dataSource) */
  data?: any[];
  /** Export handler */
  onExport?: (format: string, data: any[]) => void;
}

/**
 * Data table search configuration
 */
export interface IDataTableSearch {
  /** Search placeholder */
  placeholder?: string;
  /** Debounce time in milliseconds */
  debounceTime?: number;
  /** Search handler */
  onSearch?: (query: string) => void;
}

/**
 * Data table scroll configuration
 */
export interface IDataTableScroll {
  /** Horizontal scroll */
  x?: number | string;
  /** Vertical scroll */
  y?: number | string;
}

/**
 * Data table state interface
 */
export interface IDataTableState {
  /** Current page */
  currentPage: number;
  /** Page size */
  pageSize: number;
  /** Sort field */
  sortField: string | null;
  /** Sort direction */
  sortDirection: 'asc' | 'desc';
  /** Selected row keys */
  selectedRowKeys: (string | number)[];
  /** Active filters */
  filters: Record<string, any>;
  /** Search query */
  searchQuery: string;
}

/**
 * Data table props interface
 */
export interface IDataTableProps<T = any> extends BaseComponentProps {
  /** Data source */
  dataSource: T[];
  /** Table columns */
  columns: IDataTableColumn<T>[];
  /** Row key */
  rowKey?: string | ((record: T) => string | number);
  /** Component size */
  size?: ComponentSize;
  /** Whether table is bordered */
  bordered?: boolean;
  /** Whether to show table header */
  showHeader?: boolean;
  /** Table layout */
  tableLayout?: 'auto' | 'fixed';
  /** Whether rows are striped */
  striped?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Selection configuration */
  selection?: IDataTableSelection;
  /** Sort configuration */
  sort?: IDataTableSort;
  /** Pagination configuration */
  pagination?: IDataTablePagination | false;
  /** Filters configuration */
  filters?: IDataTableFilter[];
  /** Active filters */
  activeFilters?: Record<string, any>;
  /** Export configuration */
  export?: IDataTableExport;
  /** Search configuration */
  search?: IDataTableSearch;
  /** Scroll configuration */
  scroll?: IDataTableScroll;
  /** Theme tokens */
  theme?: ThemeTokens;
  /** Search handler */
  onSearch?: (query: string) => void;
  /** Filter change handler */
  onFilterChange?: (key: string, value: any) => void;
  /** Sort change handler */
  onSortChange?: (field: string, direction?: 'asc' | 'desc') => void;
  /** Page change handler */
  onPageChange?: (page: number, pageSize: number) => void;
}

/**
 * Data table variant types
 */
export type DataTableVariant = 'default' | 'bordered' | 'striped';

/**
 * Data table size types
 */
export type DataTableSize = 'small' | 'middle' | 'large';

/**
 * Data table sort direction types
 */
export type DataTableSortDirection = 'asc' | 'desc';

/**
 * Data table cell alignment types
 */
export type DataTableCellAlign = 'left' | 'center' | 'right';

/**
 * Data table filter types
 */
export type DataTableFilterType = 'text' | 'select' | 'date' | 'number';

/**
 * Data table export format types
 */
export type DataTableExportFormat = 'csv' | 'excel' | 'pdf';
