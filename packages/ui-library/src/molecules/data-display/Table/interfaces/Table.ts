/**
 * Table Component Interfaces
 * 
 * Type definitions for the Table component with enterprise data display features.
 */

import { BaseComponentProps } from '../../../types';

/**
 * Table column definition interface
 */
export interface ITableColumn<T = any> {
  /** Column key */
  key: string;
  /** Column header text */
  title: string;
  /** Data key for accessing row data */
  dataIndex: keyof T;
  /** Column width */
  width?: string | number;
  /** Whether column is sortable */
  sortable?: boolean;
  /** Custom render function for cell content */
  render?: (value: any, record: T, index: number) => React.ReactNode;
  /** Column alignment */
  align?: 'left' | 'center' | 'right';
  /** Whether column is resizable */
  resizable?: boolean;
  /** Column fixed position */
  fixed?: 'left' | 'right';
}

/**
 * Table pagination interface
 */
export interface ITablePagination {
  /** Current page number */
  current: number;
  /** Total number of items */
  total: number;
  /** Page size */
  pageSize: number;
  /** Available page sizes */
  pageSizeOptions?: number[];
  /** Show total items count */
  showTotal?: boolean;
  /** Show quick jumper */
  showQuickJumper?: boolean;
  /** Show size changer */
  showSizeChanger?: boolean;
  /** Page change handler */
  onChange?: (page: number, pageSize: number) => void;
}

/**
 * Table selection interface
 */
export interface ITableSelection {
  /** Selection type */
  type: 'checkbox' | 'radio';
  /** Selected row keys */
  selectedRowKeys: (string | number)[];
  /** Selection change handler */
  onChange?: (selectedRowKeys: (string | number)[], selectedRows: any[]) => void;
  /** Get checkbox props */
  getCheckboxProps?: (record: any) => { disabled?: boolean };
}

/**
 * Table sort configuration interface
 */
export interface ITableSort {
  /** Sort field */
  field: string;
  /** Sort direction */
  direction: 'asc' | 'desc';
  /** Sort change handler - business logic handled by container */
  onSortChange?: (field: string) => void;
}

/**
 * Table expand configuration interface
 */
export interface ITableExpand {
  /** Expanded row keys */
  expandedRowKeys: (string | number)[];
  /** Expand change handler */
  onExpandedRowsChange?: (expandedRows: (string | number)[]) => void;
  /** Expanded row render function */
  expandedRowRender?: (record: any, index: number, indent: number, expanded: boolean) => React.ReactNode;
}

/**
 * Table scroll configuration interface
 */
export interface ITableScroll {
  /** Horizontal scroll */
  x?: number | string;
  /** Vertical scroll */
  y?: number | string;
}

/**
 * Table State Interface
 * Represents the internal state of a table component
 */
export interface ITableState {
  /** Current page number */
  currentPage: number;
  /** Page size */
  pageSize: number;
  /** Selected row keys */
  selectedRowKeys: (string | number)[];
  /** Expanded row keys */
  expandedRowKeys: (string | number)[];
  /** Column widths */
  columnWidths: Record<string, number>;
  /** Loading state */
  loading: boolean;
  /** Sort configuration */
  sort?: ITableSort;
  /** Filters */
  filters?: Record<string, any>;
}

/**
 * Table Props
 */
export interface ITableProps<T = any> extends BaseComponentProps {
  /** Data source */
  dataSource: T[];
  /** Columns configuration */
  columns: ITableColumn<T>[];
  /** Row key */
  rowKey: string | ((record: T) => string | number);
  /** Loading state */
  loading?: boolean;
  /** Pagination configuration */
  pagination?: ITablePagination | false;
  /** Selection configuration */
  selection?: ITableSelection;
  /** Sort configuration */
  sort?: ITableSort;
  /** Expand configuration */
  expandable?: ITableExpand;
  /** Scroll configuration */
  scroll?: ITableScroll;
  /** Bordered */
  bordered?: boolean;
  /** Size */
  size?: 'small' | 'middle' | 'large';
  /** Show header */
  showHeader?: boolean;
  /** Table layout */
  tableLayout?: 'auto' | 'fixed';
  /** Empty text */
  emptyText?: string;
  /** Custom CSS class */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

export default ITableProps;
