/**
 * DataTable Molecule Interface
 * 
 * Defines the contract for the DataTable molecule with enterprise-grade
 * table management functionality including atomic composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Table column configuration interface
 */
export interface ITableColumnConfig {
  /** Column unique identifier */
  id: string;
  
  /** Column header text */
  header: string;
  
  /** Column width */
  width?: string;
  
  /** Column alignment */
  align?: 'left' | 'center' | 'right';
  
  /** Sortable column */
  sortable?: boolean;
  
  /** Filterable column */
  filterable?: boolean;
  
  /** Custom cell renderer */
  render?: (value: any, row: any, index: number) => React.ReactNode;
}

/**
 * Table row data interface
 */
export interface ITableRowData {
  /** Row unique identifier */
  id: string;
  
  /** Row data object */
  data: Record<string, any>;
  
  /** Whether row is selected */
  selected?: boolean;
  
  /** Whether row is disabled */
  disabled?: boolean;
  
  /** Row click handler */
  onClick?: () => void;
}

/**
 * Sort direction type
 */
export type SortDirection = 'asc' | 'desc';

/**
 * Column alignment type
 */
export type ColumnAlignment = 'left' | 'center' | 'right';

/**
 * DataTable molecule props interface
 */
export interface IDataTableProps extends BaseComponentProps {
  /** Table columns configuration */
  columns: ITableColumnConfig[];
  
  /** Table rows data */
  rows: ITableRowData[];
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show table borders */
  bordered?: boolean;
  
  /** Show striped rows */
  striped?: boolean;
  
  /** Hoverable rows */
  hoverable?: boolean;
  
  /** Sortable table */
  sortable?: boolean;
  
  /** Current sort column */
  sortColumn?: string;
  
  /** Sort direction */
  sortDirection?: SortDirection;
  
  /** Sort change handler */
  onSort?: (columnId: string, direction: SortDirection) => void;
  
  /** Row selection handler */
  onRowSelect?: (rowId: string, selected: boolean) => void;
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Loading state */
  loading?: boolean;
}

/**
 * DataTable state interface
 */
export interface IDataTableState {
  /** Component loading state */
  isLoading?: boolean;
  
  /** Component error state */
  hasError?: boolean;
  
  /** Error information */
  error?: Error | null;
  
  /** Current sort column */
  currentSortColumn?: string;
  
  /** Current sort direction */
  currentSortDirection?: SortDirection;
  
  /** Selected rows */
  selectedRows: Set<string>;
}
