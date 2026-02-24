
import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import {
  ITableProps,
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
 * Pure component implementation for table functionality with:
 * - PureComponent inheritance for performance optimization
 * - Sorting and pagination
 * - Row selection and expansion
 * - Column resizing and fixed positioning
 * - Responsive design and scrolling
 * - Loading and empty states
 * - Theme integration
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */
export class Table<T = any> extends PureComponent<ITableProps<T>> {
  static displayName = 'Table';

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
   * Main render method
   */
  render(): ReactNode {
    const {
      dataSource = [],
      columns = [],
      rowKey,
      loading = false,
      pagination,
      selection,
      sort,
      expandable,
      scroll,
      bordered = false,
      size = 'middle',
      showHeader = true,
      tableLayout = 'auto',
      emptyText = 'No data',
      className,
      testId
    } = this.props;

    const containerStyles = createTableContainerStyles(size, bordered, className);
    const tableStyles = createTableStyles(tableLayout, size);
    const scrollStyles = createScrollStyles(scroll?.x, scroll?.y);

    return (
      <div className={cx(containerStyles)} data-testid={testId}>
        <div className={scrollStyles}>
          <table className={tableStyles}>
            {showHeader && (
              <thead>
                <tr>
                  {selection && (
                    <th className={createSelectionColumnStyles()}>
                      <input
                        type={selection.type}
                        className="selection-checkbox"
                        checked={selection.selectedRowKeys.length === dataSource.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            const allKeys = dataSource.map((record, index) =>
                              this.getRowKey(record, index)
                            );
                            selection.onChange?.(allKeys, dataSource);
                          } else {
                            selection.onChange?.([], []);
                          }
                        }}
                      />
                    </th>
                  )}
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      style={{ width: column.width }}
                      className={cx(
                        column.resizable && createResizeHandleStyles(),
                        column.align === 'center' && 'text-center',
                        column.align === 'right' && 'text-right',
                        column.fixed === 'left' && 'fixed-left',
                        column.fixed === 'right' && 'fixed-right'
                      )}
                      onClick={() => {
                        if (column.sortable && sort) {
                          const newSort = {
                            field: column.dataIndex as string,
                            direction:
                              sort?.field === column.dataIndex && sort.direction === 'asc'
                                ? 'desc'
                                : 'asc'
                          };
                          // Sort change would be handled by container
                        }
                      }}
                    >
                      <div className="column-header-content">
                        {column.title}
                        {column.sortable && sort?.field === column.dataIndex && (
                          <span className="sort-indicator">
                            {sort.direction === 'asc' ? '↑' : '↓'}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {dataSource.map((record, index) => {
                const key = this.getRowKey(record, index);
                const isExpanded = expandable?.expandedRowKeys?.includes(key) ?? false;
                const isSelected = selection?.selectedRowKeys.includes(key);

                return (
                  <React.Fragment key={key}>
                    <tr
                      className={cx(
                        isSelected && 'selected-row',
                        isExpanded && 'expanded-row'
                      )}
                      onClick={() => {
                        if (expandable) {
                          const currentExpanded = [...expandable.expandedRowKeys];
                          const index = currentExpanded.indexOf(key);
                          if (index > -1) {
                            currentExpanded.splice(index, 1);
                          } else {
                            currentExpanded.push(key);
                          }
                          expandable.onExpandedRowsChange?.(currentExpanded);
                        }
                      }}
                    >
                      {selection && (
                        <td className={createSelectionColumnStyles()}>
                          <input
                            type={selection.type}
                            className="selection-checkbox"
                            checked={isSelected}
                            disabled={selection.getCheckboxProps?.(record)?.disabled}
                            onChange={(e) => {
                              if (selection.type === 'radio') {
                                // Radio selection: replace all selections
                                selection.onChange?.([key], [record]);
                              } else {
                                // Checkbox selection: toggle current selection
                                const currentKeys = [...selection.selectedRowKeys];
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
                        const value = (record as any)[column.dataIndex];
                        return (
                          <td
                            key={column.key}
                            style={{ width: column.width }}
                            className={cx(
                              column.resizable && createResizeHandleStyles(),
                              column.align === 'center' && 'text-center',
                              column.align === 'right' && 'text-right',
                              column.fixed === 'left' && 'fixed-left',
                              column.fixed === 'right' && 'fixed-right'
                            )}
                          >
                            {column.render ? (
                              column.render(value, record, index)
                            ) : (
                              value
                            )}
                          </td>
                        );
                      })}
                    </tr>
                    {expandable && isExpanded && (
                      <tr>
                        <td colSpan={columns.length + (selection ? 1 : 0)}>
                          <div className={createExpandedRowStyles()}>
                            {expandable.expandedRowRender?.(record, index, 0, isExpanded)}
                          </div>
                        </td>
                      </tr>
                    )}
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
            {emptyText}
          </div>
        )}
        {pagination && (
          <div className={createPaginationStyles()}>
            <div className="pagination-controls">
              {pagination.showTotal && (
                <span className="pagination-total">
                  Total {pagination.total} items
                </span>
              )}

              <div className="pagination-info">
                Page {pagination.current} of {Math.ceil(pagination.total / pagination.pageSize)}
              </div>

              {pagination.showQuickJumper && (
                <div className="pagination-jumper">
                  <span>Go to</span>
                  <input
                    type="number"
                    min={1}
                    max={Math.ceil(pagination.total / pagination.pageSize)}
                    defaultValue={pagination.current}
                    onChange={(e) => {
                      const page = parseInt(e.target.value);
                      if (page > 0 && page <= Math.ceil(pagination.total / pagination.pageSize)) {
                        pagination.onChange?.(page, pagination.pageSize);
                      }
                    }}
                  />
                </div>
              )}

              {pagination.showSizeChanger && pagination.pageSizeOptions && (
                <div className="pagination-size-changer">
                  <span>Items per page</span>
                  <select
                    value={pagination.pageSize}
                    onChange={(e) => {
                      const newPageSize = parseInt(e.target.value);
                      pagination.onChange?.(1, newPageSize);
                    }}
                  >
                    {pagination.pageSizeOptions.map(size => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default Table;
