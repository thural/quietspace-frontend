import React, { PureComponent } from 'react';
import { cx } from '@emotion/css';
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
import {
  createDataTableContainerStyles,
  createTableToolbarStyles,
  createSearchInputStyles,
  createFilterDropdownStyles,
  createExportButtonStyles,
  createTableStyles,
  createPaginationStyles,
  createLoadingOverlayStyles,
  createEmptyStateStyles,
  createScrollStyles,
  createTableBodyStyles,
  createSelectionColumnStyles,
  createTableHeaderStyles
} from './styles';

/**
 * Enterprise DataTable Component
 * 
 * Pure presentational component that renders data table with:
 * - Search and filtering capabilities
 * - Export functionality
 * - Pagination and sorting
 * - Row selection
 * - Responsive design
 * 
 * Built using enterprise PureComponent pattern with prop-driven behavior.
 */
export class DataTable<T = any> extends PureComponent<IDataTableProps<T>> {
  private searchTimeout?: number;
  private filterDropdownRef?: HTMLDivElement;
  private isFilterDropdownOpen = false;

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
   * Handle search
   */
  private handleSearch = (query: string): void => {
    const { search } = this.props;

    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    this.searchTimeout = window.setTimeout(() => {
      this.props.onSearch?.(query);

      if (search?.onSearch) {
        search.onSearch(query);
      }
    }, search?.debounceTime || 300);
  };

  /**
   * Toggle filter dropdown
   */
  private toggleFilterDropdown = (): void => {
    this.isFilterDropdownOpen = !this.isFilterDropdownOpen;
    this.forceUpdate();
  };

  /**
   * Close filter dropdown when clicking outside
   */
  private handleDocumentClick = (event: MouseEvent): void => {
    if (this.filterDropdownRef && !this.filterDropdownRef.contains(event.target as Node)) {
      this.isFilterDropdownOpen = false;
      this.forceUpdate();
    }
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (key: string, value: any): void => {
    const { filters, onFilterChange } = this.props;

    const filter = filters?.find(f => f.key === key);
    if (filter?.onChange) {
      filter.onChange(value);
    }

    if (onFilterChange) {
      onFilterChange(key, value);
    }
  };

  /**
   * Handle export
   */
  private handleExport = (format: string): void => {
    const { export: exportConfig, dataSource } = this.props;

    if (exportConfig?.onExport) {
      const exportData = exportConfig.data || dataSource;
      exportConfig.onExport(format, exportData);
    }

    // Default export handlers if no custom handler provided
    if (!exportConfig?.onExport) {
      this.defaultExportHandler(format, exportConfig?.data || dataSource);
    }
  };

  /**
   * Default export handler
   */
  private defaultExportHandler = (format: string, data: any[]): void => {
    switch (format) {
      case 'csv':
        this.exportToCSV(data);
        break;
      case 'excel':
        this.exportToExcel(data);
        break;
      case 'pdf':
        this.exportToPDF(data);
        break;
      default:
        console.warn(`Unsupported export format: ${format}`);
    }
  };

  /**
   * Export to CSV
   */
  private exportToCSV = (data: any[]): void => {
    if (!data.length) return;

    const { columns } = this.props;
    const headers = columns.map(col => col.title).join(',');
    const rows = data.map(record =>
      columns.map(col => {
        const value = (record as any)[col.key];
        return col.render ? '' : (col.format ? col.format(value) : value);
      }).join(',')
    ).join('\n');

    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  /**
   * Export to Excel (simplified version)
   */
  private exportToExcel = (data: any[]): void => {
    // For now, fall back to CSV
    // In a real implementation, you'd use a library like xlsx
    console.log('Excel export not implemented - falling back to CSV');
    this.exportToCSV(data);
  };

  /**
   * Export to PDF (simplified version)
   */
  private exportToPDF = (data: any[]): void => {
    // For now, fall back to CSV
    // In a real implementation, you'd use a library like jsPDF
    console.log('PDF export not implemented - falling back to CSV');
    this.exportToCSV(data);
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (field: string): void => {
    const { onSortChange, sort } = this.props;

    let newDirection: 'asc' | 'desc' = 'asc';

    // If clicking the same field, toggle direction
    if (sort?.field === field) {
      newDirection = sort.direction === 'asc' ? 'desc' : 'asc';
    }

    if (onSortChange) {
      onSortChange(field);
    }
  };

  /**
   * Handle selection change
   */
  private handleSelectionChange = (selectedRowKeys: (string | number)[]): void => {
    const { selection } = this.props;

    if (selection?.onChange) {
      const selectedRows = this.props.dataSource.filter((record, index) =>
        selectedRowKeys.includes(this.getRowKey(record, index))
      );
      selection.onChange(selectedRowKeys, selectedRows);
    }
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number, pageSize?: number): void => {
    const { pagination, onPageChange } = this.props;

    if (pagination && pagination.onChange) {
      pagination.onChange(page, pageSize || pagination.pageSize);
    }

    if (onPageChange) {
      onPageChange(page, pageSize || (pagination && typeof pagination === 'object' ? pagination.pageSize : 10));
    }
  };

  /**
   * Handle page size change
   */
  private handlePageSizeChange = (pageSize: number): void => {
    const { pagination } = this.props;

    if (pagination) {
      this.handlePageChange(1, pageSize);
    }
  };

  /**
   * Setup document click listener for filter dropdown
   */
  componentDidMount(): void {
    document.addEventListener('click', this.handleDocumentClick);
  }

  /**
   * Cleanup document click listener
   */
  componentWillUnmount(): void {
    document.removeEventListener('click', this.handleDocumentClick);
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
  }

  /**
   * Main render method
   */
  render(): React.ReactNode {
    const {
      dataSource,
      columns,
      rowKey,
      loading,
      pagination,
      selection,
      sort,
      bordered = false,
      size = 'middle',
      showHeader = true,
      tableLayout = 'auto',
      className,
      testId,
      scroll
    } = this.props;

    return (
      <div className={createDataTableContainerStyles(size, bordered, className)} data-testid={testId}>
        <div className={cx(scroll && createScrollStyles(scroll?.x, scroll?.y))}>
          <table className={createTableStyles(size, tableLayout)}>
            {showHeader && this.renderTableHeader()}
            <tbody className={createTableBodyStyles()}>
              {dataSource.map((record, index) => {
                const key = this.getRowKey(record, index);
                const isSelected = selection?.selectedRowKeys?.includes(key);

                return (
                  <React.Fragment key={key}>
                    <tr
                      className={cx(
                        isSelected && 'selected-row'
                      )}
                      onClick={() => {
                        if (selection?.onChange) {
                          const selectedRows = dataSource.filter((record, index) =>
                            selection.selectedRowKeys?.includes(this.getRowKey(record, index))
                          );
                          selection.onChange([...(selection.selectedRowKeys || []), key], selectedRows);
                        }
                      }}
                    >
                      {selection && (
                        <td className={createSelectionColumnStyles()}>
                          <input
                            type={selection.type}
                            className="selection-checkbox"
                            checked={isSelected}
                            disabled={selection.getCheckboxProps?.(record)?.disabled || false}
                            onChange={(e) => {
                              if (selection.type === 'radio') {
                                selection.onChange?.([key], [record]);
                              } else {
                                const currentKeys = [...(selection.selectedRowKeys || [])];
                                if (e.target.checked) {
                                  currentKeys.push(key);
                                } else {
                                  const index = currentKeys.indexOf(key);
                                  if (index > -1) {
                                    currentKeys.splice(index, 1);
                                  }
                                }
                                selection.onChange?.(currentKeys, dataSource.filter((r, i) =>
                                  currentKeys.includes(this.getRowKey(r, i))
                                ));
                              }
                            }}
                          />
                        </td>
                      )}

                      {columns.map((column) => {
                        const value = (record as any)[column.key];
                        return (
                          <td
                            key={column.key}
                            className={cx(
                              column.align === 'center' && 'text-center',
                              column.align === 'right' && 'text-right'
                            )}
                          >
                            {column.render ? (
                              column.render(value, record, index)
                            ) : (
                              column.format ? column.format(value) : value
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
        {loading && (
          <div className={createLoadingOverlayStyles()}>
            <div className="loading-spinner">Loading...</div>
          </div>
        )}
        {dataSource.length === 0 && (
          <div className={createEmptyStateStyles()}>
            No data available
          </div>
        )}
        {pagination && (
          <div className={createPaginationStyles()}>
            <span>
              Page {pagination.current} of {Math.ceil(dataSource.length / pagination.pageSize)}
            </span>
          </div>
        )}
      </div>
    );
  }

  /**
   * Render toolbar
   */
  private renderToolbar = (): React.ReactNode => {
    const { search, filters, export: exportConfig } = this.props;

    if (!search && !filters && !exportConfig) return null;

    return (
      <div className={createTableToolbarStyles()}>
        <div className="toolbar-left">
          {search && (
            <div className={createSearchInputStyles(this.props.theme || {})}>
              <input
                type="text"
                placeholder={search.placeholder || 'Search...'}
                onChange={(e) => this.props.onSearch?.(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>
          )}

          {filters && (
            <div className={createFilterDropdownStyles()} ref={(ref) => { this.filterDropdownRef = ref!; }}>
              <button
                className={`filter-button ${Object.keys(this.props.activeFilters || {}).length > 0 ? 'active' : ''}`}
                onClick={this.toggleFilterDropdown}
              >
                Filters {Object.keys(this.props.activeFilters || {}).length > 0 && `(${Object.keys(this.props.activeFilters || {}).length})`}
                <span>▼</span>
              </button>

              <div className="filter-dropdown" style={{ display: this.isFilterDropdownOpen ? 'block' : 'none' }}>
                {filters.map((filter) => (
                  <div key={filter.key} className="filter-item">
                    <label className="filter-label">{filter.label}</label>
                    {filter.type === 'text' && (
                      <input
                        type="text"
                        value={filter.value || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      />
                    )}
                    {filter.type === 'select' && filter.options && (
                      <select
                        value={filter.value || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      >
                        <option value="">All</option>
                        {filter.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    )}
                    {filter.type === 'date' && (
                      <input
                        type="date"
                        value={filter.value || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      />
                    )}
                    {filter.type === 'number' && (
                      <input
                        type="number"
                        value={filter.value || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {exportConfig && (
            <div className={createExportButtonStyles()}>
              {exportConfig.formats.map((format) => (
                <button
                  key={format}
                  onClick={() => this.handleExport(format)}
                >
                  Export {format.toUpperCase()}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render table header
   */
  private renderTableHeader = (): React.ReactNode => {
    const { columns, sort } = this.props;

    return (
      <thead className={createTableHeaderStyles(this.props.size)}>
        <tr>
          {columns.map((column) => (
            <th
              key={column.key}
              className={cx(
                column.sortable && 'sortable',
                column.align === 'center' && 'text-center',
                column.align === 'right' && 'text-right'
              )}
              onClick={() => {
                if (column.sortable) {
                  this.handleSortChange(column.key);
                }
              }}
            >
              <div className="column-header-content">
                {column.title}
                {column.sortable && sort?.field === column.key && (
                  <span className="sort-indicator">
                    {sort.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </div>
            </th>
          ))}
        </tr>
      </thead>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): React.ReactNode => {
    const { pagination } = this.props;

    // Return null if pagination is disabled or not provided
    if (pagination === false || !pagination) return null;

    return (
      <div className={createPaginationStyles()}>
        <span>
          Page {pagination.current} of {Math.ceil((pagination.total || 0) / pagination.pageSize)}
        </span>
        {pagination.showSizeChanger && (
          <select
            value={pagination.pageSize}
            onChange={(e) => this.handlePageSizeChange(Number(e.target.value))}
          >
            {pagination.pageSizeOptions?.map(size => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
        )}
      </div>
    );
  };
}

export default DataTable;
