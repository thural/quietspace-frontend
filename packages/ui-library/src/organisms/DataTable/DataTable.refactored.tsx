/**
 * DataTable Organism - Enterprise data table component
 *
 * Advanced data table with molecular composition using TableRow and TableCell molecules.
 * Provides comprehensive data display capabilities including sorting, filtering,
 * pagination, and selection.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design Organism
 */

import React, { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import { getSpacing, getColor, getTypography, getRadius, getTransition } from '../../utils/utils';
import TableRow from '../../molecules/table/TableRow';
import TableCell from '../../molecules/table/TableCell';
import type { IDataTableProps, IDataTableState, IDataTableColumn, IDataTableSelection, IDataTableSort, IDataTablePagination, IDataTableFilter, IDataTableExport, IDataTableSearch } from './interfaces/IDataTable';

/**
 * DataTable Organism Component
 */
class DataTable<T = any> extends PureComponent<IDataTableProps<T>, IDataTableState> {
  private searchTimeout?: number;
  private filterDropdownRef?: HTMLDivElement;
  private isFilterDropdownOpen = false;

  constructor(props: IDataTableProps<T>) {
    super(props);
    
    this.state = {
      currentPage: (props.pagination && typeof props.pagination === 'object' && props.pagination.current) || 1,
      pageSize: (props.pagination && typeof props.pagination === 'object' && props.pagination.pageSize) || 10,
      sortField: props.sort?.field || null,
      sortDirection: props.sort?.direction || 'asc',
      selectedRowKeys: props.selection?.selectedRowKeys || [],
      filters: props.activeFilters || {},
      searchQuery: ''
    };
  }

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get row key
   */
  private getRowKey = (record: T, index: number): string | number => {
    const { rowKey } = this.props;

    if (typeof rowKey === 'function') {
      return rowKey(record);
    }

    return (record as any)[rowKey as string] || index;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { size = 'middle', bordered = false, className = '' } = this.props;

    const sizeStyles = {
      small: {
        padding: theme.spacing.sm,
        fontSize: theme.typography.fontSize.sm
      },
      middle: {
        padding: theme.spacing.md,
        fontSize: theme.typography.fontSize.base
      },
      large: {
        padding: theme.spacing.lg,
        fontSize: theme.typography.fontSize.lg
      }
    };

    const currentSize = sizeStyles[size as keyof typeof sizeStyles] || sizeStyles.middle;

    return css`
      background: ${theme.colors.background.primary};
      border-radius: ${getRadius(theme, 'md')};
      border: ${bordered ? `1px solid ${theme.colors.border.medium}` : 'none'};
      overflow: hidden;
      position: relative;
      
      .data-table-wrapper {
        overflow-x: auto;
        overflow-y: auto;
        max-height: ${this.props.scroll?.y ? `${this.props.scroll.y}px` : 'none'};
      }
      
      .data-table {
        width: 100%;
        border-collapse: collapse;
        font-size: ${currentSize.fontSize};
        
        .table-header {
          background: ${theme.colors.background.secondary};
          border-bottom: 2px solid ${theme.colors.border.medium};
          
          .header-cell {
            padding: ${currentSize.padding};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
            text-align: left;
            border-bottom: 1px solid ${theme.colors.border.medium};
            white-space: nowrap;
            
            &.sortable {
              cursor: pointer;
              transition: ${getTransition(theme, 'fast')};
              
              &:hover {
                background: ${theme.colors.background.tertiary};
              }
            }
            
            &.center {
              text-align: center;
            }
            
            &.right {
              text-align: right;
            }
            
            .sort-indicator {
              margin-left: ${theme.spacing.xs};
              opacity: 0.6;
            }
          }
        }
        
        .table-body {
          .data-row {
            transition: ${getTransition(theme, 'normal')};
            border-bottom: 1px solid ${theme.colors.border.light};
            
            &:hover {
              background: ${theme.colors.background.tertiary};
            }
            
            &.selected {
              background: ${theme.colors.brand[100]};
            }
            
            &.striped {
              background: ${theme.colors.background.secondary};
              
              &:hover {
                background: ${theme.colors.background.tertiary};
              }
            }
            
            .data-cell {
              padding: ${currentSize.padding};
              color: ${theme.colors.text.primary};
              border-bottom: 1px solid ${theme.colors.border.light};
              
              &.center {
                text-align: center;
              }
              
              &.right {
                text-align: right;
              }
            }
          }
        }
      }
      
      .table-toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: ${theme.spacing.md};
        background: ${theme.colors.background.secondary};
        border-bottom: 1px solid ${theme.colors.border.medium};
        
        .toolbar-left {
          display: flex;
          gap: ${theme.spacing.md};
          align-items: center;
        }
        
        .toolbar-right {
          display: flex;
          gap: ${theme.spacing.sm};
        }
        
        .search-input {
          position: relative;
          
          input {
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            padding-left: ${theme.spacing.xl};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${getRadius(theme, 'sm')};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-size: ${theme.typography.fontSize.sm};
            
            &::placeholder {
              color: ${theme.colors.text.tertiary};
            }
            
            &:focus {
              outline: none;
              border-color: ${theme.colors.brand[500]};
              box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
            }
          }
          
          .search-icon {
            position: absolute;
            left: ${theme.spacing.sm};
            top: 50%;
            transform: translateY(-50%);
            color: ${theme.colors.text.tertiary};
            font-size: ${theme.typography.fontSize.sm};
          }
        }
        
        .filter-dropdown {
          position: relative;
          
          .filter-button {
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${getRadius(theme, 'sm')};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: ${getTransition(theme, 'fast')};
            
            &:hover {
              background: ${theme.colors.background.tertiary};
            }
            
            &.active {
              border-color: ${theme.colors.brand[500]};
              color: ${theme.colors.brand[500]};
            }
          }
          
          .filter-menu {
            position: absolute;
            top: 100%;
            left: 0;
            z-index: 1000;
            min-width: 200px;
            padding: ${theme.spacing.md};
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${getRadius(theme, 'md')};
            box-shadow: ${theme.shadows.md};
            margin-top: ${theme.spacing.xs};
            
            .filter-item {
              margin-bottom: ${theme.spacing.md};
              
              &:last-child {
                margin-bottom: 0;
              }
              
              .filter-label {
                display: block;
                margin-bottom: ${theme.spacing.xs};
                font-size: ${theme.typography.fontSize.sm};
                font-weight: ${theme.typography.fontWeight.medium};
                color: ${theme.colors.text.primary};
              }
              
              input, select {
                width: 100%;
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                border: 1px solid ${theme.colors.border.medium};
                border-radius: ${getRadius(theme, 'xs')};
                background: ${theme.colors.background.primary};
                color: ${theme.colors.text.primary};
                font-size: ${theme.typography.fontSize.sm};
              }
            }
          }
        }
        
        .export-button {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${getRadius(theme, 'sm')};
          background: ${theme.colors.background.primary};
          color: ${theme.colors.text.primary};
          font-size: ${theme.typography.fontSize.sm};
          cursor: pointer;
          transition: ${getTransition(theme, 'fast')};
          
          &:hover {
            background: ${theme.colors.background.tertiary};
          }
        }
      }
      
      .table-pagination {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: ${theme.spacing.md};
        background: ${theme.colors.background.secondary};
        border-top: 1px solid ${theme.colors.border.medium};
        
        .pagination-info {
          color: ${theme.colors.text.secondary};
          font-size: ${theme.typography.fontSize.sm};
        }
        
        .pagination-controls {
          display: flex;
          gap: ${theme.spacing.sm};
          align-items: center;
          
          .page-size-selector {
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${getRadius(theme, 'xs')};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-size: ${theme.typography.fontSize.sm};
          }
          
          .pagination-button {
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${getRadius(theme, 'xs')};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: ${getTransition(theme, 'fast')};
            
            &:hover:not(:disabled) {
              background: ${theme.colors.background.tertiary};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
      }
      
      .loading-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: ${theme.colors.background.overlay};
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        
        .loading-spinner {
          width: 24px;
          height: 24px;
          border: 2px solid ${theme.colors.border.medium};
          border-top: 2px solid ${theme.colors.brand[500]};
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      }
      
      .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: ${theme.spacing.xl};
        color: ${theme.colors.text.tertiary};
        text-align: center;
        
        .empty-icon {
          font-size: 48px;
          margin-bottom: ${theme.spacing.md};
          opacity: 0.5;
        }
        
        .empty-title {
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        }
        
        .empty-description {
          font-size: ${theme.typography.fontSize.sm};
          max-width: 400px;
        }
      }
      
      ${className || ''}
    `;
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
      this.setState({ searchQuery: query });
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

    const newFilters = { ...this.state.filters, [key]: value };
    this.setState({ filters: newFilters });

    const filter = filters?.find((f: IDataTableFilter) => f.key === key);
    if (filter?.onChange) {
      filter.onChange(value);
    }

    if (onFilterChange) {
      onFilterChange(key, value);
    }
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (field: string): void => {
    const { onSortChange } = this.props;
    const { sortField, sortDirection } = this.state;

    let newDirection: 'asc' | 'desc' = 'asc';

    // If clicking the same field, toggle direction
    if (sortField === field) {
      newDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    }

    this.setState({
      sortField: field,
      sortDirection: newDirection
    });

    if (onSortChange) {
      onSortChange(field, newDirection);
    }
  };

  /**
   * Handle selection change
   */
  private handleSelectionChange = (selectedRowKeys: (string | number)[]): void => {
    const { selection } = this.props;

    this.setState({ selectedRowKeys });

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

    this.setState({
      currentPage: page,
      pageSize: pageSize || this.state.pageSize
    });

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
    this.handlePageChange(1, pageSize);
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
   * Render toolbar
   */
  private renderToolbar = (): ReactNode => {
    const { search, filters, export: exportConfig } = this.props;

    if (!search && !filters && !exportConfig) return null;

    return (
      <div className="table-toolbar">
        <div className="toolbar-left">
          {search && (
            <div className="search-input">
              <input
                type="text"
                placeholder={search.placeholder || 'Search...'}
                onChange={(e) => this.handleSearch(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>
          )}

          {filters && (
            <div className="filter-dropdown" ref={(ref) => { this.filterDropdownRef = ref!; }}>
              <button
                className={`filter-button ${Object.keys(this.state.filters).length > 0 ? 'active' : ''}`}
                onClick={this.toggleFilterDropdown}
              >
                Filters {Object.keys(this.state.filters).length > 0 && `(${Object.keys(this.state.filters).length})`}
                <span>▼</span>
              </button>

              <div className="filter-menu" style={{ display: this.isFilterDropdownOpen ? 'block' : 'none' }}>
                {filters.map((filter: IDataTableFilter) => (
                  <div key={filter.key} className="filter-item">
                    <label className="filter-label">{filter.label}</label>
                    {filter.type === 'text' && (
                      <input
                        type="text"
                        value={this.state.filters[filter.key] || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      />
                    )}
                    {filter.type === 'select' && filter.options && (
                      <select
                        value={this.state.filters[filter.key] || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      >
                        <option value="">All</option>
                        {filter.options?.map((option: { value: string; label: string }) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    )}
                    {filter.type === 'date' && (
                      <input
                        type="date"
                        value={this.state.filters[filter.key] || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      />
                    )}
                    {filter.type === 'number' && (
                      <input
                        type="number"
                        value={this.state.filters[filter.key] || ''}
                        onChange={(e) => this.handleFilterChange(filter.key, e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="toolbar-right">
          {exportConfig && (
            <div className="export-controls">
              {exportConfig.formats.map((format: string) => (
                <button
                  key={format}
                  className="export-button"
                  onClick={() => exportConfig.onExport?.(format, this.props.dataSource)}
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
  private renderTableHeader = (): ReactNode => {
    const { columns } = this.props;
    const { sortField, sortDirection } = this.state;

    return (
      <thead className="table-header">
        <tr>
          {columns.map((column: IDataTableColumn<T>) => (
            <TableCell
              key={column.key}
              isHeader={true}
              align={column.align}
              width={column.width}
              className={cx(
                column.sortable && 'sortable',
                column.align === 'center' && 'center',
                column.align === 'right' && 'right'
              )}
              onClick={() => {
                if (column.sortable) {
                  this.handleSortChange(column.key);
                }
              }}
              theme={this.getTheme()}
            >
              <div className="header-cell">
                {column.title}
                {column.sortable && sortField === column.key && (
                  <span className="sort-indicator">
                    {sortDirection === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </div>
            </TableCell>
          ))}
        </tr>
      </thead>
    );
  };

  /**
   * Render table body
   */
  private renderTableBody = (): ReactNode => {
    const { dataSource, selection, striped } = this.props;
    const { selectedRowKeys } = this.state;

    return (
      <tbody className="table-body">
        {dataSource.map((record: T, index: number) => {
          const key = this.getRowKey(record, index);
          const isSelected = selectedRowKeys.includes(key);

          return (
            <TableRow
              key={key}
              selected={isSelected}
              striped={striped && index % 2 === 1}
              className="data-row"
              theme={this.getTheme()}
            >
              {this.props.columns.map((column: IDataTableColumn<T>) => {
                const value = (record as any)[column.key];
                return (
                  <TableCell
                    key={column.key}
                    align={column.align}
                    width={column.width}
                    className={cx(
                      column.align === 'center' && 'center',
                      column.align === 'right' && 'right'
                    )}
                    theme={this.getTheme()}
                  >
                    {column.render ? (
                      column.render(value, record, index)
                    ) : (
                      column.format ? column.format(value) : value
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          );
        })}
      </tbody>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { pagination } = this.props;
    const { currentPage, pageSize } = this.state;

    if (pagination === false || !pagination) return null;

    const total = pagination.total || this.props.dataSource.length;
    const totalPages = Math.ceil(total / pageSize);

    return (
      <div className="table-pagination">
        <div className="pagination-info">
          Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, total)} of {total} entries
        </div>
        <div className="pagination-controls">
          <button
            className="pagination-button"
            disabled={currentPage === 1}
            onClick={() => this.handlePageChange(currentPage - 1)}
          >
            Previous
          </button>
          
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          
          <button
            className="pagination-button"
            disabled={currentPage === totalPages}
            onClick={() => this.handlePageChange(currentPage + 1)}
          >
            Next
          </button>
          
          {pagination.showSizeChanger && (
            <select
              className="page-size-selector"
              value={pageSize}
              onChange={(e) => this.handlePageSizeChange(Number(e.target.value))}
            >
              {pagination.pageSizeOptions?.map((size: number) => (
                <option key={size} value={size}>
                  {size} per page
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      dataSource,
      loading,
      className = '',
      testId
    } = this.props;

    return (
      <div className={cx('data-table-container', this.getContainerStyles(), className)} data-testid={testId}>
        {this.renderToolbar()}
        
        <div className="data-table-wrapper">
          <table className="data-table">
            {this.renderTableHeader()}
            {this.renderTableBody()}
          </table>
        </div>
        
        {loading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
          </div>
        )}
        
        {dataSource.length === 0 && !loading && (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <div className="empty-title">No Data Available</div>
            <div className="empty-description">
              There are no records to display at the moment.
            </div>
          </div>
        )}
        
        {this.renderPagination()}
      </div>
    );
  }
}

export default DataTable;
