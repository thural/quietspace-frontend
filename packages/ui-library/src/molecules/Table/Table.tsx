/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITableProps, ITableState, ITableColumn, TableSortDirection } from './interfaces/ITable';
import {
  createTableStyles,
  createResponsiveStyles,
  createTableAnimations
} from './styles/Table.styles';

/**
 * Table Component
 * 
 * Enterprise-grade table component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Table extends React.PureComponent<ITableProps, ITableState> {
  static defaultProps: Partial<ITableProps> = {
    variant: 'default',
    size: 'md',
    bordered: false,
    striped: false,
    hoverable: true,
    loading: false,
    loadingMessage: 'Loading table...',
    emptyMessage: 'No data to display',
    showHeader: true,
    showFooter: false,
    disabled: false,
    ariaLive: 'polite'
  };

  constructor(props: ITableProps) {
    super(props);

    const pagination = props.pagination === false ? null : props.pagination;

    this.state = {
      isMounted: false,
      sortConfig: props.sortConfig || { field: '', direction: null },
      filterConfig: props.filterConfig || {},
      selectedRowKeys: new Set(props.rowSelection?.selectedRowKeys || []),
      expandedRowKeys: new Set(),
      currentPage: pagination?.current || 1,
      pageSize: pagination?.pageSize || 10
    };
  }

  /**
   * Component did mount - set up table
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ITableProps): void {
    const { sortConfig, filterConfig, rowSelection, pagination } = this.props;
    const { sortConfig: stateSortConfig, filterConfig: stateFilterConfig, selectedRowKeys, currentPage, pageSize } = this.state;

    if (prevProps.sortConfig !== sortConfig) {
      this.setState({ sortConfig: sortConfig || { field: '', direction: null } });
    }

    if (prevProps.filterConfig !== filterConfig) {
      this.setState({ filterConfig: filterConfig || {} });
    }

    if (prevProps.rowSelection?.selectedRowKeys !== rowSelection?.selectedRowKeys) {
      this.setState({ selectedRowKeys: new Set(rowSelection?.selectedRowKeys || []) });
    }

    const prevPagination = prevProps.pagination === false ? null : prevProps.pagination;
    const currentPagination = pagination === false ? null : pagination;

    if (prevPagination?.current !== currentPagination?.current) {
      this.setState({ currentPage: currentPagination?.current || 1 });
    }

    if (prevPagination?.pageSize !== currentPagination?.pageSize) {
      this.setState({ pageSize: currentPagination?.pageSize || 10 });
    }
  }

  /**
   * Component will unmount - clean up table
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Handle column sort
   */
  private handleColumnSort = (column: ITableColumn): void => {
    const { onSort } = this.props;
    const { sortConfig } = this.state;

    if (!column.sortable) return;

    let newDirection: TableSortDirection = 'asc';
    if (sortConfig.field === column.key) {
      if (sortConfig.direction === 'asc') {
        newDirection = 'desc';
      } else if (sortConfig.direction === 'desc') {
        newDirection = null;
      }
    }

    const newSortConfig = { field: column.key, direction: newDirection };
    this.setState({ sortConfig: newSortConfig });

    onSort?.(column.key, newDirection);
    column.onSort?.(newDirection, column);
  };

  /**
   * Handle row selection
   */
  private handleRowSelection = (record: Record<string, unknown>, index: number, selected: boolean): void => {
    const { rowSelection, onRowClick } = this.props;
    const { selectedRowKeys } = this.state;

    if (!rowSelection) return;

    const newSelectedKeys = new Set(selectedRowKeys);
    const recordKey = this.getRecordKey(record, index);

    if (rowSelection.type === 'radio') {
      newSelectedKeys.clear();
      if (selected) {
        newSelectedKeys.add(recordKey);
      }
    } else {
      if (selected) {
        newSelectedKeys.add(recordKey);
      } else {
        newSelectedKeys.delete(recordKey);
      }
    }

    this.setState({ selectedRowKeys: newSelectedKeys });

    const selectedRows = this.getSelectedRecords(newSelectedKeys);
    rowSelection.onChange?.(Array.from(newSelectedKeys), selectedRows);

    if (selected) {
      onRowClick?.(record, index);
    }
  };

  /**
   * Handle row expand
   */
  private handleRowExpand = (record: Record<string, unknown>, index: number): void => {
    const { onRowExpand } = this.props;
    const { expandedRowKeys } = this.state;

    const recordKey = this.getRecordKey(record, index);
    const newExpandedKeys = new Set(expandedRowKeys);

    if (newExpandedKeys.has(recordKey)) {
      newExpandedKeys.delete(recordKey);
    } else {
      newExpandedKeys.add(recordKey);
    }

    this.setState({ expandedRowKeys: newExpandedKeys });
    onRowExpand?.(record, index);
  };

  /**
   * Handle pagination change
   */
  private handlePaginationChange = (page: number, pageSize: number): void => {
    const { pagination } = this.props;

    this.setState({ currentPage: page, pageSize });
    pagination?.onChange?.(page, pageSize);
  };

  /**
   * Get record key
   */
  private getRecordKey = (record: Record<string, unknown>, index: number): string => {
    return (record.key as string) || `${index}`;
  };

  /**
   * Get selected records
   */
  private getSelectedRecords = (selectedKeys: Set<string>): Record<string, unknown>[] => {
    const { dataSource } = this.props;

    return dataSource.filter((record, index) => {
      const key = this.getRecordKey(record, index);
      return selectedKeys.has(key);
    });
  };

  /**
   * Sort data
   */
  private sortData = (data: Record<string, unknown>[]): Record<string, unknown>[] => {
    const { sortConfig } = this.state;
    const { columns } = this.props;

    if (!sortConfig.field || !sortConfig.direction) {
      return data;
    }

    const column = columns.find(col => col.key === sortConfig.field);
    if (!column) return data;

    return [...data].sort((a, b) => {
      const aValue = a[column.dataIndex];
      const bValue = b[column.dataIndex];

      if (aValue === undefined && bValue === undefined) return 0;
      if (aValue === undefined) return 1;
      if (bValue === undefined) return -1;

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  /**
   * Filter data
   */
  private filterData = (data: Record<string, unknown>[]): Record<string, unknown>[] => {
    const { filterConfig } = this.state;
    const { columns } = this.props;

    return data.filter(record => {
      return Object.entries(filterConfig).every(([field, values]) => {
        if (!values || values.length === 0) return true;

        const column = columns.find(col => col.key === field);
        if (!column) return true;

        const recordValue = record[column.dataIndex];
        return values.includes(recordValue);
      });
    });
  };

  /**
   * Paginate data
   */
  private paginateData = (data: Record<string, unknown>[]): Record<string, unknown>[] => {
    const { pagination } = this.props;
    const { currentPage, pageSize } = this.state;

    if (!pagination) return data;

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return data.slice(startIndex, endIndex);
  };

  /**
   * Render table header
   */
  private renderTableHeader = (): ReactNode => {
    const { columns, showHeader, headerRender, rowSelection } = this.props;
    const { sortConfig } = this.state;

    if (!showHeader) return null;

    if (headerRender) {
      return headerRender(columns);
    }

    return (
      <thead>
        <tr>
          {rowSelection && (
            <th className="table-selection">
              {rowSelection.type === 'checkbox' ? (
                <input
                  type="checkbox"
                  onChange={(e) => {
                    const checked = e.target.checked;
                    const { dataSource } = this.props;
                    const { selectedRowKeys } = this.state;

                    if (checked) {
                      const allKeys = dataSource.map((record, index) => this.getRecordKey(record, index));
                      this.setState({ selectedRowKeys: new Set(allKeys) });
                    } else {
                      this.setState({ selectedRowKeys: new Set() });
                    }
                  }}
                  checked={selectedRowKeys.size > 0}
                />
              ) : null}
            </th>
          )}
          {columns.map(column => (
            <th
              key={column.key}
              className={column.sortable ? 'sortable' : ''}
              style={{
                width: column.width,
                textAlign: column.align || 'left'
              }}
              onClick={() => this.handleColumnSort(column)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: column.align === 'center' ? 'center' : column.align === 'right' ? 'flex-end' : 'flex-start' }}>
                {column.title}
                {column.sortable && (
                  <span className={`table-sort-icon ${sortConfig.field === column.key ? sortConfig.direction || '' : ''}`}>
                    ▲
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
   * Render table body
   */
  private renderTableBody = (): ReactNode => {
    const { dataSource, columns, rowSelection, rowRender, cellRender, disabled } = this.props;
    const { selectedRowKeys, expandedRowKeys } = this.state;

    let processedData = this.sortData(dataSource);
    processedData = this.filterData(processedData);
    processedData = this.paginateData(processedData);

    if (processedData.length === 0) {
      return (
        <tbody>
          <tr>
            <td colSpan={columns.length + (rowSelection ? 1 : 0)} style={{ textAlign: 'center', padding: '48px' }}>
              {this.props.emptyMessage}
            </td>
          </tr>
        </tbody>
      );
    }

    return (
      <tbody>
        {processedData.map((record, index) => {
          const recordKey = this.getRecordKey(record, index);
          const isSelected = selectedRowKeys.has(recordKey);
          const isExpanded = expandedRowKeys.has(recordKey);
          const isDisabled = disabled || (rowSelection?.getCheckboxProps?.(record)?.disabled);

          if (rowRender) {
            return rowRender(record, index);
          }

          return (
            <React.Fragment key={recordKey}>
              <tr
                className={`${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                onClick={() => !isDisabled && this.handleRowSelection(record, index, !isSelected)}
              >
                {rowSelection && (
                  <td className="table-selection">
                    <input
                      type={rowSelection.type}
                      checked={isSelected}
                      disabled={isDisabled}
                      onChange={() => this.handleRowSelection(record, index, !isSelected)}
                    />
                  </td>
                )}
                {columns.map(column => {
                  const value = record[column.dataIndex];

                  if (cellRender) {
                    return (
                      <td
                        key={column.key}
                        style={{ textAlign: column.align || 'left' }}
                      >
                        {cellRender(value, column, record, index)}
                      </td>
                    );
                  }

                  if (column.render) {
                    return (
                      <td
                        key={column.key}
                        style={{ textAlign: column.align || 'left' }}
                      >
                        {column.render(value, record, index)}
                      </td>
                    );
                  }

                  return (
                    <td
                      key={column.key}
                      style={{ textAlign: column.align || 'left' }}
                    >
                      {value as ReactNode}
                    </td>
                  );
                })}
              </tr>
            </React.Fragment>
          );
        })}
      </tbody>
    );
  };

  /**
   * Render table footer
   */
  private renderTableFooter = (): ReactNode => {
    const { showFooter, footer } = this.props;

    if (!showFooter || !footer) return null;

    return (
      <tfoot>
        <tr>
          <td colSpan={this.props.columns.length}>
            {footer}
          </td>
        </tr>
      </tfoot>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { pagination } = this.props;
    const { currentPage, pageSize } = this.state;

    if (!pagination) return null;

    const totalPages = Math.ceil(pagination.total / pageSize);
    const hasPrevious = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
      <div className="table-pagination">
        <div className="pagination-info">
          {pagination.showTotal && (
            <span>
              Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, pagination.total)} of {pagination.total} items
            </span>
          )}
        </div>

        <div className="pagination-controls">
          <button
            className="pagination-button"
            disabled={!hasPrevious}
            onClick={() => this.handlePaginationChange(currentPage - 1, pageSize)}
          >
            Previous
          </button>

          <div className="pagination-pages">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`pagination-button ${page === currentPage ? 'active' : ''}`}
                onClick={() => this.handlePaginationChange(page, pageSize)}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            className="pagination-button"
            disabled={!hasNext}
            onClick={() => this.handlePaginationChange(currentPage + 1, pageSize)}
          >
            Next
          </button>

          {pagination.showSizeChanger && (
            <select
              className="pagination-select"
              value={pageSize}
              onChange={(e) => this.handlePaginationChange(1, parseInt(e.target.value))}
            >
              {(pagination.pageSizeOptions || [10, 20, 50, 100]).map(size => (
                <option key={size} value={size}>
                  {size} / page
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="table-loading">
        <div className="table-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Table Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      columns,
      variant = 'default',
      size = 'md',
      bordered = false,
      striped = false,
      hoverable = true,
      loading = false,
      disabled = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const tableStyles = createTableStyles(theme, {
      variant,
      size,
      bordered,
      striped,
      hoverable,
      loading,
      showHeader: this.props.showHeader,
      showFooter: this.props.showFooter,
      hasSelection: !!this.props.rowSelection,
      hasPagination: !!this.props.pagination,
      hasScroll: !!this.props.scroll
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createTableAnimations();

    return (
      <div
        className={css`${tableStyles} ${responsiveStyles} ${animations}`}
        role="table"
        aria-label={ariaLabel || 'Table'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <div className={`table-container ${className || ''}`}>
          <table>
            {this.renderTableHeader()}
            {this.renderTableBody()}
            {this.renderTableFooter()}
          </table>
        </div>

        {this.renderPagination()}
      </div>
    );
  }
}

export default Table;
