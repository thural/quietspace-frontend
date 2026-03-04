/**
 * DataGrid Container Component
 * 
 * Business logic container for DataGrid functionality that orchestrates
 * the pure UI DataGrid component with data management, sorting, pagination,
 * and selection. Follows enterprise patterns with proper service injection
 * and state management.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import { PureComponent, ReactNode } from 'react';
import type {
  IDataGridProps,
  IDataGridSort,
  IDataGridPagination
} from './interfaces';
import { DataGrid } from './DataGrid';

/**
 * DataGrid Container Props Interface
 */
export interface IDataGridContainerProps<T = any> extends Omit<IDataGridProps<T>, 'theme'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: import('@quiet-space/core-theming').ThemeTokens;
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Page size for pagination */
  pageSize?: number;
  /** Available page sizes for pagination */
  pageSizeOptions?: number[];
  /** Show total items count in pagination */
  showTotal?: boolean;
  /** Show quick jumper for pagination */
  showQuickJumper?: boolean;
  /** Show size changer for pagination */
  showSizeChanger?: boolean;
  /** Selection type (checkbox or radio) */
  selectionType?: 'checkbox' | 'radio';
  /** Function to get checkbox props for conditional disabling */
  getCheckboxProps?: (record: T) => { disabled?: boolean };
  /** DataGrid ID for state persistence */
  dataGridId?: string;
  /** Enable state persistence to localStorage */
  persistState?: boolean;
}

/**
 * DataGrid Container State Interface
 */
export interface IDataGridContainerState<T = any> {
  currentPage: number;
  pageSize: number;
  selectedRowKeys: (string | number)[];
  expandedRowKeys: (string | number)[];
  columnWidths: Record<string, number>;
  loading: boolean;
  sort?: IDataGridSort;
  filters?: Record<string, any>;
  columnOrder: string[];
  hiddenColumns: string[];
}

/**
 * DataGrid Container Component
 * 
 * Contains all DataGrid business logic including:
 * - Data management and state
 * - Sorting and pagination
 * - Row selection and expansion
 * - Column resizing and reordering
 * - Filter management
 * - State persistence
 */
export class DataGridContainer<T = any> extends PureComponent<IDataGridContainerProps<T>, IDataGridContainerState<T>> {
  static displayName = 'DataGridContainer';

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IDataGridContainerProps> = {
    className: '',
    testId: 'datagrid-container',
    pageSize: 20,
    pageSizeOptions: [10, 20, 50, 100],
    showTotal: true,
    showQuickJumper: false,
    showSizeChanger: true,
    selectionType: 'checkbox',
    persistState: false
  };

  /**
   * Constructor with proper initialization
   */
  constructor(props: IDataGridContainerProps<T>) {
    super(props);

    this.state = {
      currentPage: 1,
      pageSize: props.pageSize || 20,
      selectedRowKeys: [],
      expandedRowKeys: [],
      columnWidths: {},
      loading: false,
      columnOrder: props.columns?.map(col => col.key) || [],
      hiddenColumns: []
    };
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    this.initializeColumnWidths();
    if (this.props.persistState) {
      this.restoreStateFromStorage();
    }
  }

  /**
   * Component will unmount lifecycle
   */
  public componentWillUnmount(): void {
    if (this.props.persistState) {
      this.saveStateToStorage();
    }
  }

  /**
   * Component did update lifecycle
   */
  public componentDidUpdate(prevProps: IDataGridContainerProps<T>, prevState: IDataGridContainerState<T>): void {
    if (prevProps.dataSource !== this.props.dataSource) {
      this.setState({ loading: false });
    }

    // Update column order when columns change
    if (prevProps.columns !== this.props.columns) {
      this.setState({
        columnOrder: this.props.columns?.map(col => col.key) || []
      });
    }

    // Save state to storage when it changes (if persistence is enabled)
    if (this.props.persistState &&
      (prevState.currentPage !== this.state.currentPage ||
        prevState.pageSize !== this.state.pageSize ||
        prevState.selectedRowKeys !== this.state.selectedRowKeys ||
        prevState.expandedRowKeys !== this.state.expandedRowKeys ||
        prevState.sort !== this.state.sort ||
        prevState.filters !== this.state.filters ||
        prevState.columnWidths !== this.state.columnWidths ||
        prevState.columnOrder !== this.state.columnOrder ||
        prevState.hiddenColumns !== this.state.hiddenColumns)) {
      this.saveStateToStorage();
    }
  }

  /**
   * Initialize column widths
   */
  private initializeColumnWidths = (): void => {
    const { columns } = this.props;
    const columnWidths: Record<string, number> = {};

    columns?.forEach((column) => {
      columnWidths[column.key] = typeof column.width === 'number' ? column.width : 200;
    });

    this.setState({ columnWidths });
  };

  /**
   * Get row key
   */
  private getRowKey = (record: T, index: number): string | number => {
    const { rowKey } = this.props;

    if (typeof rowKey === 'function') {
      return rowKey(record);
    }

    return (record as any)[rowKey] || index;
  };

  /**
   * Handle sort change with column validation
   */
  private handleSortChange = (field: string): void => {
    // Check if column is sortable
    const column = this.props.columns?.find(col => col.key === field);
    if (!column?.sortable) return;

    const { sort } = this.state;
    let newSort: IDataGridSort;

    if (sort?.field === field) {
      newSort = {
        field,
        direction: sort.direction === 'asc' ? 'desc' : 'asc'
      };
    } else {
      newSort = {
        field,
        direction: 'asc'
      };
    }

    this.setState({ sort: newSort });
  };

  /**
   * Handle page change with optional page size
   */
  private handlePageChange = (page: number, pageSize?: number): void => {
    this.setState({
      currentPage: page,
      pageSize: pageSize || this.state.pageSize
    });
  };

  /**
   * Handle page size change
   */
  private handlePageSizeChange = (size: number): void => {
    this.setState({ pageSize: size, currentPage: 1 });
  };

  /**
   * Handle row selection with full row data
   */
  private handleRowSelection = (selectedRowKeys: (string | number)[]): void => {
    const { dataSource } = this.props;
    const selectedRows = dataSource?.filter(record => {
      const rowKey = this.getRowKey(record, dataSource.indexOf(record));
      return selectedRowKeys.includes(rowKey);
    }) || [];

    this.setState({ selectedRowKeys });

    // Call parent onChange with full data if available
    if (this.props.selection?.onChange) {
      this.props.selection.onChange(selectedRowKeys, selectedRows);
    }
  };

  /**
   * Handle row expansion
   */
  private handleRowExpansion = (expandedRowKeys: (string | number)[]): void => {
    this.setState({ expandedRowKeys });
  };

  /**
   * Handle column resize
   */
  private handleColumnResize = (columnKey: string, width: number): void => {
    this.setState(prevState => ({
      columnWidths: {
        ...prevState.columnWidths,
        [columnKey]: width
      }
    }));
  };

  /**
   * Handle column reorder
   */
  private handleColumnReorder = (fromIndex: number, toIndex: number): void => {
    const { columnOrder } = this.state;
    const newOrder = [...columnOrder];
    const [movedColumn] = newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, movedColumn);
    this.setState({ columnOrder: newOrder });
  };

  /**
   * Handle column visibility toggle
   */
  private handleColumnVisibilityToggle = (columnKey: string): void => {
    this.setState(prevState => ({
      hiddenColumns: prevState.hiddenColumns.includes(columnKey)
        ? prevState.hiddenColumns.filter(key => key !== columnKey)
        : [...prevState.hiddenColumns, columnKey]
    }));
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (filters: Record<string, any>): void => {
    this.setState({ filters, currentPage: 1 });
  };

  /**
   * Get sorted data
   */
  private getSortedData = (data: T[]): T[] => {
    const { sort } = this.state;
    if (!sort) return data;

    return [...data].sort((a, b) => {
      const aValue = (a as any)[sort.field];
      const bValue = (b as any)[sort.field];

      if (aValue < bValue) return sort.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sort.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  /**
   * Get paginated data
   */
  private getPaginatedData = (data: T[]): T[] => {
    const { currentPage, pageSize } = this.state;
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return data.slice(startIndex, endIndex);
  };

  /**
   * Get visible columns in order
   */
  private getVisibleColumns = () => {
    const { columns } = this.props;
    const { columnOrder, hiddenColumns } = this.state;

    return columns
      ?.filter(col => !hiddenColumns.includes(col.key))
      .sort((a, b) => columnOrder.indexOf(a.key) - columnOrder.indexOf(b.key)) || [];
  };

  /**
   * Save state to localStorage
   */
  private saveStateToStorage = (): void => {
    const stateKey = `datagrid-state-${this.props.dataGridId || 'default'}`;
    const stateToSave = {
      currentPage: this.state.currentPage,
      pageSize: this.state.pageSize,
      selectedRowKeys: this.state.selectedRowKeys,
      expandedRowKeys: this.state.expandedRowKeys,
      columnWidths: this.state.columnWidths,
      columnOrder: this.state.columnOrder,
      hiddenColumns: this.state.hiddenColumns,
      sort: this.state.sort,
      filters: this.state.filters
    };
    localStorage.setItem(stateKey, JSON.stringify(stateToSave));
  };

  /**
   * Restore state from localStorage
   */
  private restoreStateFromStorage = (): void => {
    const stateKey = `datagrid-state-${this.props.dataGridId || 'default'}`;
    const savedState = localStorage.getItem(stateKey);
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        this.setState(parsedState);
      } catch (error) {
        console.warn('Failed to restore DataGrid state from storage:', error);
      }
    }
  };

  /**
   * Reset all DataGrid state
   */
  public resetState = (): void => {
    this.setState({
      currentPage: 1,
      pageSize: this.props.pageSize || 20,
      selectedRowKeys: [],
      expandedRowKeys: [],
      columnWidths: {},
      loading: false,
      sort: undefined,
      filters: undefined,
      columnOrder: this.props.columns?.map(col => col.key) || [],
      hiddenColumns: []
    });

    // Clear persisted state if enabled
    if (this.props.persistState) {
      const stateKey = `datagrid-state-${this.props.dataGridId || 'default'}`;
      localStorage.removeItem(stateKey);
    }
  };

  /**
   * Render main component
   */
  render(): ReactNode {
    const { theme, className, testId } = this.props;

    if (!theme) {
      throw new Error('DataGridContainer requires a theme prop');
    }

    const {
      currentPage,
      pageSize,
      selectedRowKeys,
      expandedRowKeys,
      columnWidths,
      loading,
      sort,
      filters
    } = this.state;

    // Process data through business logic
    let processedData = this.props.dataSource || [];

    // Apply filters
    if (filters && Object.keys(filters).length > 0) {
      processedData = processedData.filter((record) => {
        return Object.entries(filters).every(([key, value]) => {
          return !value || (record as any)[key] === value;
        });
      });
    }

    // Apply sorting
    processedData = this.getSortedData(processedData);

    // Apply pagination
    const paginatedData = this.getPaginatedData(processedData);

    // Get visible columns
    const visibleColumns = this.getVisibleColumns();

    return (
      <DataGrid
        theme={theme}
        className={className}
        testId={testId}
        dataSource={paginatedData}
        columns={visibleColumns}
        rowKey={this.props.rowKey}
        loading={loading}
        pagination={{
          current: currentPage,
          total: processedData.length,
          pageSize,
          showSizeChanger: this.props.showSizeChanger,
          showQuickJumper: this.props.showQuickJumper,
          pageSizeOptions: this.props.pageSizeOptions,
          onChange: this.handlePageChange
        }}
        selection={{
          type: this.props.selectionType || 'checkbox',
          selectedRowKeys,
          onChange: this.handleRowSelection,
          getCheckboxProps: this.props.getCheckboxProps
        }}
        sort={sort}
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: this.handleRowExpansion
        }}
        columnWidths={columnWidths}
        onColumnResize={this.handleColumnResize}
        onColumnReorder={this.handleColumnReorder}
        onColumnVisibilityToggle={this.handleColumnVisibilityToggle}
        onSortChange={this.handleSortChange}
        onFilterChange={this.handleFilterChange}
        bordered={this.props.bordered}
        size={this.props.size}
        tableLayout={this.props.tableLayout}
        virtual={this.props.virtual}
        scroll={this.props.scroll}
        filters={this.props.filters}
        rowSelection={this.props.rowSelection}
      />
    );
  }
}

export default DataGridContainer;
