import React, { Component } from 'react';
import { DataTable } from './DataTable';
import {
  IDataTableProps,
  IDataTableColumn,
  IDataTableSelection,
  IDataTableSort,
  IDataTablePagination,
  IDataTableFilter,
  IDataTableExport,
  IDataTableSearch
} from './interfaces';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * DataTable Container Component
 * 
 * Manages business logic for DataTable component including:
 * - Search functionality with debouncing
 * - Filter management and state
 * - Export functionality
 * - Pagination and sorting
 * - Row selection
 * - Data processing and state persistence
 */
export interface IDataTableContainerProps<T = any> extends Omit<IDataTableProps<T>, 'onSearch' | 'onFilterChange' | 'onSortChange' | 'onPageChange' | 'onSelectionChange'> {
  /** Data source */
  dataSource: T[];
  /** Columns configuration */
  columns: IDataTableColumn<T>[];
  /** Row key */
  rowKey: string | ((record: T) => string | number);
  /** Loading state */
  loading?: boolean;
  /** Search configuration */
  search?: IDataTableSearch;
  /** Filters configuration */
  filters?: IDataTableFilter[];
  /** Export configuration */
  export?: IDataTableExport;
  /** Selection configuration */
  selection?: IDataTableSelection;
  /** Sort configuration */
  sort?: IDataTableSort;
  /** Pagination configuration */
  pagination?: IDataTablePagination | false;
  /** Theme object for token access */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
}

export interface IDataTableContainerState {
  /** Current page */
  currentPage: number;
  /** Page size */
  pageSize: number;
  /** Selected row keys */
  selectedRowKeys: (string | number)[];
  /** Search query */
  searchQuery: string;
  /** Active filters */
  activeFilters: Record<string, any>;
  /** Sort configuration */
  sort?: IDataTableSort;
  /** Loading state */
  loading: boolean;
}

export class DataTableContainer<T = any> extends Component<IDataTableContainerProps<T>, IDataTableContainerState> {
  private searchTimeout?: number;

  constructor(props: IDataTableContainerProps<T>) {
    super(props);
    this.state = {
      currentPage: 1,
      pageSize: 10,
      selectedRowKeys: [],
      searchQuery: '',
      activeFilters: {},
      sort: props.sort,
      loading: false
    };
  }

  componentDidMount(): void {
    this.restoreStateFromStorage();
  }

  componentWillUnmount(): void {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    this.saveStateToStorage();
  }

  componentDidUpdate(prevProps: IDataTableContainerProps<T>): void {
    if (prevProps.dataSource !== this.props.dataSource) {
      this.setState((prevState) => ({ ...prevState, currentPage: 1 }));
    }
  }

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
   * Handle search with debouncing
   */
  private handleSearch = (query: string): void => {
    const { search } = this.props;

    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    this.searchTimeout = window.setTimeout(() => {
      this.setState((prevState) => ({ ...prevState, searchQuery: query }));

      if (search?.onSearch) {
        search.onSearch(query);
      }
    }, search?.debounceTime || 300);
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (key: string, value: any): void => {
    const { filters } = this.props;
    const { activeFilters } = this.state;

    const newFilters = { ...activeFilters, [key]: value };

    this.setState((prevState) => ({ ...prevState, activeFilters: newFilters }));

    if (filters?.find(f => f.key === key)?.onChange) {
      const filter = filters.find(f => f.key === key);
      filter?.onChange?.(value);
    }
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (field: string): void => {
    const { sort } = this.state;
    let newDirection: 'asc' | 'desc' = 'asc';

    if (sort?.field === field) {
      newDirection = sort.direction === 'asc' ? 'desc' : 'asc';
    }

    const newSort: IDataTableSort = {
      field,
      direction: newDirection
    };

    this.setState((prevState) => ({ ...prevState, sort: newSort }));
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number, pageSize?: number): void => {
    this.setState((prevState) => ({
      ...prevState,
      currentPage: page,
      ...(pageSize !== undefined && { pageSize })
    }));
  };

  /**
   * Handle selection change
   */
  private handleSelectionChange = (selectedRowKeys: (string | number)[], selectedRows: T[]): void => {
    const { selection } = this.props;

    this.setState((prevState) => ({ ...prevState, selectedRowKeys }));

    if (selection?.onChange) {
      selection.onChange(selectedRowKeys, selectedRows);
    }
  };

  /**
   * Handle export
   */
  private handleExport = (format: string): void => {
    const { export: exportConfig } = this.props;
    const processedData = this.getProcessedData();

    if (exportConfig?.onExport) {
      exportConfig.onExport(format, processedData);
    }
  };

  /**
   * Get filtered data
   */
  private getFilteredData = (): T[] => {
    const { dataSource } = this.props;
    const { searchQuery, activeFilters } = this.state;

    let filteredData = [...dataSource];

    // Apply search filter
    if (searchQuery) {
      const { search } = this.props;
      const searchFields = search?.fields || Object.keys(dataSource[0] || {});

      filteredData = filteredData.filter(record => {
        return searchFields.some(field => {
          const value = (record as any)[field];
          return value && String(value).toLowerCase().includes(searchQuery.toLowerCase());
        });
      });
    }

    // Apply column filters
    Object.entries(activeFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        filteredData = filteredData.filter(record => {
          const recordValue = (record as any)[key];
          return recordValue === value;
        });
      }
    });

    return filteredData;
  };

  /**
   * Get sorted data
   */
  private getSortedData = (): T[] => {
    const filteredData = this.getFilteredData();
    const { sort } = this.state;

    if (!sort?.field) {
      return filteredData;
    }

    return [...filteredData].sort((a, b) => {
      if (!sort?.field) return 0;
      const aValue = (a as any)[sort.field];
      const bValue = (b as any)[sort.field];

      if (aValue === bValue) return 0;

      let comparison = 0;
      if (aValue < bValue) comparison = -1;
      if (aValue > bValue) comparison = 1;

      return sort.direction === 'desc' ? -comparison : comparison;
    });
  };

  /**
   * Get paginated data
   */
  private getPaginatedData = (): T[] => {
    const sortedData = this.getSortedData();
    const { currentPage, pageSize } = this.state;

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    return sortedData.slice(startIndex, endIndex);
  };

  /**
   * Get processed data (filtered + sorted)
   */
  private getProcessedData = (): T[] => {
    return this.getSortedData();
  };

  /**
   * Save state to localStorage
   */
  private saveStateToStorage = (): void => {
    const { rowKey } = this.props;
    const storageKey = `datatable-state-${typeof rowKey === 'function' ? 'function' : rowKey}`;

    try {
      const stateToSave = {
        currentPage: this.state.currentPage,
        pageSize: this.state.pageSize,
        selectedRowKeys: this.state.selectedRowKeys,
        searchQuery: this.state.searchQuery,
        activeFilters: this.state.activeFilters,
        sort: this.state.sort
      };
      localStorage.setItem(storageKey, JSON.stringify(stateToSave));
    } catch (error) {
      console.warn('Failed to save DataTable state to localStorage:', error);
    }
  };

  /**
   * Restore state from localStorage
   */
  private restoreStateFromStorage = (): void => {
    const { rowKey } = this.props;
    const storageKey = `datatable-state-${typeof rowKey === 'function' ? 'function' : rowKey}`;

    try {
      const savedState = localStorage.getItem(storageKey);
      if (savedState) {
        const parsedState = JSON.parse(savedState);
        this.setState((prevState) => ({
          ...prevState,
          currentPage: parsedState.currentPage || 1,
          pageSize: parsedState.pageSize || 10,
          selectedRowKeys: parsedState.selectedRowKeys || [],
          searchQuery: parsedState.searchQuery || '',
          activeFilters: parsedState.activeFilters || {},
          sort: parsedState.sort
        }));
      }
    } catch (error) {
      console.warn('Failed to restore DataTable state from localStorage:', error);
    }
  };

  /**
   * Reset state
   */
  public resetState = (): void => {
    this.setState((prevState) => ({
      ...prevState,
      currentPage: 1,
      pageSize: 10,
      selectedRowKeys: [],
      searchQuery: '',
      activeFilters: {},
      sort: undefined
    }));
  };

  render(): React.ReactNode {
    const {
      dataSource,
      columns,
      rowKey,
      loading,
      search,
      filters,
      export: exportConfig,
      selection,
      sort,
      pagination,
      theme,
      testId
    } = this.props;

    const processedData = this.getPaginatedData();
    const filteredData = this.getFilteredData();

    return (
      <DataTable<T>
        dataSource={processedData}
        columns={columns}
        rowKey={rowKey}
        loading={loading || this.state.loading}
        search={search && {
          ...search,
          value: this.state.searchQuery,
          onSearch: this.handleSearch
        }}
        filters={filters?.map(filter => ({
          ...filter,
          value: this.state.activeFilters[filter.key],
          onChange: (value) => this.handleFilterChange(filter.key, value)
        }))}
        export={exportConfig && {
          ...exportConfig,
          data: filteredData
        }}
        selection={selection && {
          ...selection,
          selectedRowKeys: this.state.selectedRowKeys,
          onChange: this.handleSelectionChange
        }}
        sort={sort && {
          ...sort,
          ...this.state.sort
        }}
        pagination={pagination && {
          ...pagination,
          current: this.state.currentPage,
          pageSize: this.state.pageSize,
          total: filteredData.length,
          onChange: this.handlePageChange
        }}
        onSortChange={this.handleSortChange}
        onExport={this.handleExport}
        theme={theme}
        testId={testId}
      />
    );
  }
}

export default DataTableContainer;
