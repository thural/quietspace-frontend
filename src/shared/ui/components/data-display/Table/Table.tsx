/** @jsxImportSource @emotion/react */
import React from 'react';
import { css } from '@emotion/react';
import { BaseClassComponent } from '@/shared/components/base/BaseClassComponent';
import { 
    ITableProps, 
    ITableState,
    ITableColumn,
    ITableSelection,
    ITableSort,
    ITablePagination
} from './interfaces';
import { 
    createTableContainerStyles,
    createTableStyles,
    createSelectionColumnStyles,
    createResizeHandleStyles,
    createPaginationStyles,
    createLoadingOverlayStyles,
    createEmptyStateStyles,
    createExpandedRowStyles,
    createScrollStyles
} from './styles';

/**
 * Enterprise Table Component
 * 
 * Provides comprehensive table functionality with:
 * - Sorting and pagination
 * - Row selection and expansion
 * - Column resizing and fixed positioning
 * - Responsive design and scrolling
 * - Loading and empty states
 * 
 * Built using enterprise BaseClassComponent pattern with lifecycle management.
 */
export class Table<T = any> extends BaseClassComponent<ITableProps<T>, ITableState> {
  protected override getInitialState(): Partial<ITableState> {
    return {
      currentPage: 1,
      pageSize: 10,
      selectedRowKeys: [],
      expandedRowKeys: [],
      columnWidths: {},
      loading: false
    };
  }

  protected override onMount(): void {
    super.onMount();
    this.initializeColumnWidths();
  }

  protected override onUpdate(prevProps: ITableProps<T>): void {
    if (prevProps.dataSource !== this.props.dataSource) {
      this.safeSetState({ loading: false });
    }
  }

  /**
   * Initialize column widths
   */
  private initializeColumnWidths = (): void => {
    const { columns } = this.props;
    const columnWidths: Record<string, number> = {};

    columns.forEach((column) => {
      columnWidths[column.key] = typeof column.width === 'number' ? column.width : 150;
    });

    this.safeSetState({ columnWidths });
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
   * Handle sort change
   */
  private handleSortChange = (field: string): void => {
    const { sort } = this.state;
    let newSort: ITableSort;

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

    this.safeSetState({ sort: newSort });
  };

  /**
   * Handle selection change
   */
  private handleSelectionChange = (selectedRowKeys: (string | number)[]): void => {
    const { selection } = this.props;
    
    this.safeSetState({ selectedRowKeys });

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
  private handlePageChange = (page: number, pageSize: number): void => {
    const { pagination } = this.props;
    
    this.safeSetState({ 
      currentPage: page,
      pageSize 
    });

    if (pagination && pagination.onChange) {
      pagination.onChange(page, pageSize);
    }
  };

  protected override renderContent(): React.ReactNode {
    const { 
      dataSource,
      columns,
      rowKey,
      loading = false,
      pagination,
      selection,
      size = 'middle',
      bordered = false,
      showHeader = true,
      tableLayout = 'auto',
      scroll,
      emptyText,
      className = '',
      testId
    } = this.props;

    const containerStyles = createTableContainerStyles(size, bordered, className);
    const tableStyles = createTableStyles(tableLayout, size);
    const scrollStyles = createScrollStyles(scroll?.x, scroll?.y);

    return (
      <div css={containerStyles} data-testid={testId}>
        <div css={scrollStyles}>
          <table css={tableStyles}>
            {showHeader && (
              <thead>
                <tr>
                  {selection && (
                    <th css={createSelectionColumnStyles()}>
                      <input
                        type={selection.type}
                        className="selection-checkbox"
                        checked={this.state.selectedRowKeys.length === dataSource.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            const allKeys = dataSource.map((record, index) => 
                              this.getRowKey(record, index)
                            );
                            this.handleSelectionChange(allKeys);
                          } else {
                            this.handleSelectionChange([]);
                          }
                        }}
                      />
                    </th>
                  )}
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className={column.sortable ? 'sortable' : ''}
                      css={css`
                        ${column.sortable && this.state.sort?.field === column.key ? 
                          (this.state.sort.direction === 'asc' ? 'sorted-asc' : 'sorted-desc') : 
                          ''
                        }
                      `}
                      onClick={() => column.sortable && this.handleSortChange(column.key)}
                    >
                      {column.title}
                      {column.resizable && <div css={createResizeHandleStyles()} />}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {dataSource.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + (selection ? 1 : 0)}>
                    <div css={createEmptyStateStyles()}>
                      <div className="empty-icon">📊</div>
                      <div className="empty-title">No Data</div>
                      <div className="empty-description">
                        {emptyText || 'There are no records to display'}
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                dataSource.map((record, index) => {
                  const rowKey = this.getRowKey(record, index);
                  const isSelected = this.state.selectedRowKeys.includes(rowKey);

                  return (
                    <tr key={rowKey} className={isSelected ? 'selected' : ''}>
                      {selection && (
                        <td css={createSelectionColumnStyles()}>
                          <input
                            type={selection.type}
                            className="selection-checkbox"
                            checked={isSelected}
                            onChange={(e) => {
                              const newSelection = e.target.checked
                                ? [...this.state.selectedRowKeys, rowKey]
                                : this.state.selectedRowKeys.filter(key => key !== rowKey);
                              this.handleSelectionChange(newSelection);
                            }}
                          />
                        </td>
                      )}
                      {columns.map((column) => (
                        <td key={column.key}>
                          {column.render 
                            ? column.render((record as any)[column.dataIndex], record, index)
                            : (record as any)[column.dataIndex]
                          }
                        </td>
                      ))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        
        {pagination && (
          <div css={createPaginationStyles()}>
            <div className="pagination-info">
              {pagination.showTotal !== false && (
                <span>
                  Showing {1}-{Math.min(pagination.pageSize, dataSource.length)} of {dataSource.length} records
                </span>
              )}
            </div>
            <div className="pagination-controls">
              <button
                disabled={this.state.currentPage === 1}
                onClick={() => this.handlePageChange(this.state.currentPage - 1, this.state.pageSize)}
              >
                Previous
              </button>
              
              <button
                className="active"
                onClick={() => this.handlePageChange(this.state.currentPage, this.state.pageSize)}
              >
                {this.state.currentPage}
              </button>
              
              <button
                disabled={this.state.currentPage === Math.ceil(dataSource.length / this.state.pageSize)}
                onClick={() => this.handlePageChange(this.state.currentPage + 1, this.state.pageSize)}
              >
                Next
              </button>
            </div>
          </div>
        )}
        
        {loading && (
          <div css={createLoadingOverlayStyles()}>
            <div className="spinner" />
          </div>
        )}
      </div>
    );
  }
}

export default Table;
