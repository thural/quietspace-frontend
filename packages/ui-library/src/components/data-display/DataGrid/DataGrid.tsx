
import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import {
  IDataGridProps,
  IDataGridColumn,
  IDataGridSort,
  IDataGridPagination
} from './interfaces';
import {
  createDataGridContainerStyles,
  createTableStyles,
  createTableHeaderStyles,
  createTableBodyStyles,
  createCellStyles,
  createPaginationStyles,
  createSelectionColumnStyles,
  createResizeHandleStyles,
  createLoadingOverlayStyles,
  createEmptyStateStyles,
  createExpandedRowStyles
} from './styles';
import { getSpacing, getColor, getBorderWidth, getRadius } from '../../../utils/utils';
import { Table, TableHeader, TableBody, TableRow, TableCell } from '../../../molecules/table';
import Button from '../../../atoms/Button/Button.unified';

/**
 * Enterprise DataGrid Component
 * 
 * Pure component implementation for advanced data grid functionality with:
 * - PureComponent inheritance for performance optimization
 * - Column resizing and sorting
 * - Row selection and expansion
 * - Cell editing capabilities
 * - Virtual scrolling support
 * - Responsive design
 * - Theme integration
 * - CSS className composition
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */
export class DataGrid<T = any> extends PureComponent<IDataGridProps<T>> {
  static displayName = 'DataGrid';
  private tableRef = React.createRef<HTMLTableElement>();
  private containerRef = React.createRef<HTMLDivElement>();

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
   * Render page numbers with ellipsis for large page counts
   */
  private renderPageNumbers = (pagination: IDataGridPagination): ReactNode => {
    const totalPages = Math.ceil(pagination.total / pagination.pageSize);
    const current = pagination.current;
    const maxVisiblePages = 5; // Show max 5 page numbers

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is small
      return Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
        <Button
          key={pageNum}
          variant={pageNum === current ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => pagination.onChange?.(pageNum, pagination.pageSize)}
          theme={this.props.theme}
        >
          {pageNum}
        </Button>
      ));
    }

    const pages: ReactNode[] = [];
    const startPage = Math.max(1, current - 2);
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    // Always show first page
    pages.push(
      <Button
        key={1}
        variant={1 === current ? 'primary' : 'secondary'}
        size="sm"
        onClick={() => pagination.onChange?.(1, pagination.pageSize)}
        theme={this.props.theme}
      >
        1
      </Button>
    );

    // Add ellipsis if needed
    if (startPage > 2) {
      pages.push(<span key="ellipsis-start">...</span>);
    }

    // Add middle pages
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={i === current ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => pagination.onChange?.(i, pagination.pageSize)}
          theme={this.props.theme}
        >
          {i}
        </Button>
      );
    }

    // Add ellipsis if needed
    if (endPage < totalPages - 1) {
      pages.push(<span key="ellipsis-end">...</span>);
    }

    // Always show last page
    if (totalPages > 1) {
      pages.push(
        <Button
          key={totalPages}
          variant={totalPages === current ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => pagination.onChange?.(totalPages, pagination.pageSize)}
          theme={this.props.theme}
        >
          {totalPages}
        </Button>
      );
    }

    return <div style={{ display: 'flex', gap: '4px' }}>{pages}</div>;
  };

  /**
   * Handle cell editing
   */
  private handleCellEdit = (rowKey: string | number, field: string, value: any) => {
    const { onCellEdit } = this.props;
    if (onCellEdit) {
      onCellEdit(rowKey, field, value);
    }
  };

  /**
   * Handle cell edit start
   */
  private handleCellEditStart = (rowKey: string | number, field: string, value: any) => {
    this.handleCellEdit(rowKey, field, value);
  };

  /**
   * Handle cell editing completion
   */
  private handleCellEditComplete = (value: any): void => {
    const { onCellEdit, editingCell } = this.props;
    if (onCellEdit && editingCell) {
      onCellEdit(editingCell.rowKey, editingCell.field, value);
    }
  };

  /**
   * Handle cell editing cancellation
   */
  private handleCellEditCancel = (): void => {
    // Container will handle setting editingCell to null
    const { onCellEdit, editingCell } = this.props;
    if (onCellEdit && editingCell) {
      onCellEdit(editingCell.rowKey, editingCell.field, editingCell.value);
    }
  };

  /**
   * Render cell editor based on editor type
   */
  private renderCellEditor = (editor: any, value: any, rowKey: string | number, field: string): ReactNode => {
    const { type, options, validate } = editor;

    switch (type) {
      case 'text':
        return (
          <input
            type="text"
            defaultValue={value}
            autoFocus
            onBlur={(e) => {
              const newValue = e.target.value;
              if (!validate || validate(newValue) === true) {
                this.handleCellEditComplete(newValue);
              } else {
                this.handleCellEditCancel();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const newValue = (e.target as HTMLInputElement).value;
                if (!validate || validate(newValue) === true) {
                  this.handleCellEditComplete(newValue);
                }
              } else if (e.key === 'Escape') {
                this.handleCellEditCancel();
              }
            }}
            style={{
              width: '100%',
              padding: '4px',
              border: `1px solid ${getColor(this.props.theme!, 'border.primary')}`,
              borderRadius: '4px'
            }}
          />
        );

      case 'number':
        return (
          <input
            type="number"
            defaultValue={value}
            autoFocus
            onBlur={(e) => {
              const newValue = Number(e.target.value);
              if (!validate || validate(newValue) === true) {
                this.handleCellEditComplete(newValue);
              } else {
                this.handleCellEditCancel();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const newValue = Number((e.target as HTMLInputElement).value);
                if (!validate || validate(newValue) === true) {
                  this.handleCellEditComplete(newValue);
                }
              } else if (e.key === 'Escape') {
                this.handleCellEditCancel();
              }
            }}
            style={{
              width: '100%',
              padding: '4px',
              border: `1px solid ${getColor(this.props.theme!, 'border.primary')}`,
              borderRadius: '4px'
            }}
          />
        );

      case 'select':
        return (
          <select
            defaultValue={value}
            autoFocus
            onChange={(e) => {
              const newValue = e.target.value;
              if (!validate || validate(newValue) === true) {
                this.handleCellEditComplete(newValue);
              }
            }}
            onBlur={(e) => {
              const newValue = e.target.value;
              if (!validate || validate(newValue) === true) {
                this.handleCellEditComplete(newValue);
              } else {
                this.handleCellEditCancel();
              }
            }}
            style={{
              width: '100%',
              padding: '4px',
              border: `1px solid ${getColor(this.props.theme!, 'border.primary')}`,
              borderRadius: '4px'
            }}
          >
            {options?.map((option: any) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <input
            type="checkbox"
            defaultChecked={value}
            autoFocus
            onChange={(e) => {
              this.handleCellEditComplete(e.target.checked);
            }}
            style={{
              margin: '0',
              cursor: 'pointer'
            }}
          />
        );

      default:
        return (
          <input
            type="text"
            defaultValue={value}
            autoFocus
            onBlur={(e) => this.handleCellEditComplete(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                this.handleCellEditComplete((e.target as HTMLInputElement).value);
              } else if (e.key === 'Escape') {
                this.handleCellEditCancel();
              }
            }}
            style={{
              width: '100%',
              padding: '4px',
              border: `1px solid ${getColor(this.props.theme!, 'border.primary')}`,
              borderRadius: '4px'
            }}
          />
        );
    }
  };

  /**
   * Start column resizing
   */
  private startColumnResize = (columnKey: string, e: React.MouseEvent): void => {
    const { onColumnResize, columnWidths } = this.props;

    // Container will handle setting resizingColumn state
    if (onColumnResize) {
      const startX = e.clientX;
      const startWidth = columnWidths?.[columnKey] || 200;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const deltaX = moveEvent.clientX - startX;
        const newWidth = Math.max(50, startWidth + deltaX);
        onColumnResize(columnKey, newWidth);
      };

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
  };

  /**
   * Start column reordering
   */
  private startColumnReorder = (columnKey: string, startIndex: number): void => {
    // Container will handle setting draggingColumn state
    if (this.props.onColumnReorder) {
      this.props.onColumnReorder(startIndex, startIndex); // Placeholder - container handles logic
    }
  };

  /**
   * Handle column visibility toggle
   */
  private handleColumnVisibilityToggle = (columnKey: string): void => {
    if (this.props.onColumnVisibilityToggle) {
      this.props.onColumnVisibilityToggle(columnKey);
    }
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (filters: Record<string, any>): void => {
    if (this.props.onFilterChange) {
      this.props.onFilterChange(filters);
    }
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
      tableLayout = 'auto',
      virtual = false,
      className,
      testId,
      columnWidths,
      onColumnResize,
      onColumnReorder,
      onColumnVisibilityToggle,
      onSortChange,
      onFilterChange,
      onCellEdit,
      filters,
      rowSelection,
      theme
    } = this.props;

    // Merge rowSelection with selection for backward compatibility
    const mergedSelection = rowSelection || selection;

    if (!theme) {
      throw new Error('DataGrid requires a theme prop');
    }

    const containerStyles = createDataGridContainerStyles(theme, size, bordered, className);
    const tableStyles = createTableStyles(theme, tableLayout, virtual);
    const headerStyles = createTableHeaderStyles(theme, size);
    const bodyStyles = createTableBodyStyles(theme);

    return (
      <div className={cx(containerStyles)} data-testid={testId} ref={this.containerRef}>
        <div style={scroll ? { overflow: 'auto', maxWidth: scroll.x, maxHeight: scroll.y } : {}}>
          <table className={tableStyles} ref={this.tableRef}>
            <thead className={headerStyles}>
              <tr>
                {mergedSelection && (
                  <th className={createSelectionColumnStyles(theme)}>
                    <input
                      type={mergedSelection.type}
                      className="selection-checkbox"
                      checked={mergedSelection.selectedRowKeys?.length === dataSource.length}
                      onChange={(e) => {
                        if (e.target.checked) {
                          const allKeys = dataSource.map((record, index) =>
                            this.getRowKey(record, index)
                          );
                          mergedSelection.onChange?.(allKeys, dataSource);
                        } else {
                          mergedSelection.onChange?.([], []);
                        }
                      }}
                    />
                  </th>
                )}
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={cx(
                      column.resizable && createResizeHandleStyles(theme),
                      column.align === 'center' && 'text-center',
                      column.align === 'right' && 'text-right',
                      column.fixed && `fixed-column fixed-${column.fixed}`,
                      column.filterable && 'filterable-column'
                    )}
                    style={{
                      width: columnWidths?.[column.key] || column.width,
                      minWidth: column.minWidth,
                      maxWidth: column.maxWidth,
                      position: column.fixed ? 'sticky' : undefined,
                      left: column.fixed === 'left' ? 0 : undefined,
                      right: column.fixed === 'right' ? 0 : undefined,
                      zIndex: column.fixed ? 10 : undefined,
                      backgroundColor: column.fixed ? getColor(theme, 'background.primary') : undefined
                    }}
                    onClick={() => {
                      if (column.sortable && onSortChange) {
                        onSortChange(column.key);
                      }
                    }}
                  >
                    <div className="column-header-content">
                      <div
                        className="column-title"
                        draggable={!!onColumnReorder}
                        onDragStart={() => {
                          if (onColumnReorder) {
                            const index = columns.findIndex(col => col.key === column.key);
                            this.startColumnReorder(column.key, index);
                          }
                        }}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          if (onColumnReorder && this.props.draggingColumn) {
                            const targetIndex = columns.findIndex(col => col.key === column.key);
                            onColumnReorder(this.props.draggingColumn.startIndex, targetIndex);
                            // Container will handle setting draggingColumn to null
                          }
                        }}
                      >
                        {column.title}
                      </div>
                      <div className="column-controls">
                        {column.sortable && sort?.field === column.key && (
                          <span className="sort-indicator">
                            {sort.direction === 'asc' ? '↑' : '↓'}
                          </span>
                        )}
                        {column.filterable && (
                          <span
                            className="filter-indicator"
                            title="Filter available"
                            onClick={() => this.handleColumnVisibilityToggle(column.key)}
                          >
                            🔍
                          </span>
                        )}
                        {column.fixed && (
                          <span className="fixed-indicator" title="Fixed column">
                            📌
                          </span>
                        )}
                        {onColumnVisibilityToggle && (
                          <span
                            className="visibility-toggle"
                            title="Toggle column visibility"
                            onClick={() => this.handleColumnVisibilityToggle(column.key)}
                          >
                            👁️
                          </span>
                        )}
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={bodyStyles}>
              {dataSource.map((record, index) => {
                const key = this.getRowKey(record, index);
                const isExpanded = expandable?.expandedRowKeys?.includes(key) ?? false;
                const isSelected = mergedSelection?.selectedRowKeys?.includes(key);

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
                      {mergedSelection && (
                        <td className={createSelectionColumnStyles(theme)}>
                          <input
                            type={mergedSelection.type}
                            className="selection-checkbox"
                            checked={isSelected}
                            disabled={mergedSelection.getCheckboxProps?.(record)?.disabled}
                            onChange={(e) => {
                              if (mergedSelection.type === 'radio') {
                                mergedSelection.onChange?.([key], [record]);
                              } else {
                                const currentKeys = [...mergedSelection.selectedRowKeys];
                                if (e.target.checked) {
                                  currentKeys.push(key);
                                } else {
                                  const index = currentKeys.indexOf(key);
                                  if (index > -1) {
                                    currentKeys.splice(index, 1);
                                  }
                                }
                                mergedSelection.onChange?.(currentKeys, dataSource.filter((r, i) =>
                                  currentKeys.includes(this.getRowKey(r, i))
                                ));
                              }
                            }}
                          />
                        </td>
                      )}
                      {columns.map((column) => {
                        const value = (record as any)[column.key];
                        const isEditing = this.props.editingCell?.rowKey === key && this.props.editingCell?.field === column.key;

                        return (
                          <td
                            key={column.key}
                            className={cx(
                              column.resizable && createResizeHandleStyles(theme),
                              column.align === 'center' && createCellStyles(theme, 'center'),
                              column.align === 'right' && createCellStyles(theme, 'right'),
                              column.fixed && `fixed-column fixed-${column.fixed}`,
                              column.editor && 'editable-cell',
                              isEditing && 'editing-cell'
                            )}
                            style={{
                              width: columnWidths?.[column.key] || column.width,
                              minWidth: column.minWidth,
                              maxWidth: column.maxWidth,
                              position: column.fixed ? 'sticky' : undefined,
                              left: column.fixed === 'left' ? 0 : undefined,
                              right: column.fixed === 'right' ? 0 : undefined,
                              zIndex: column.fixed ? 10 : undefined,
                              backgroundColor: column.fixed
                                ? getColor(theme, 'background.primary')
                                : isEditing
                                  ? getColor(theme, 'background.tertiary')
                                  : undefined,
                              cursor: column.resizable ? 'col-resize' : undefined
                            }}
                            onClick={() => {
                              if (column.editor && onCellEdit) {
                                this.handleCellEditStart(key, column.key, value);
                              }
                            }}
                            onMouseDown={(e) => {
                              if (column.resizable && onColumnResize) {
                                this.startColumnResize(column.key, e);
                              }
                            }}
                          >
                            {isEditing && column.editor ? (
                              this.renderCellEditor(column.editor, value, key, column.key)
                            ) : column.render ? (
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
                          <div className={createExpandedRowStyles(theme)}>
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
          <div className={createLoadingOverlayStyles(theme)}>
            <div className="loading-spinner">Loading...</div>
          </div>
        )}
        {filters && Object.keys(filters).length > 0 && (
          <div className="filter-controls" style={{ padding: '8px', borderBottom: '1px solid #e9ecef' }}>
            <strong>Filters:</strong>
            {Object.entries(filters).map(([key, value]) => (
              <span key={key} style={{ margin: '0 8px', padding: '4px 8px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
                {key}: {String(value)}
                <button
                  onClick={() => {
                    const newFilters = { ...filters };
                    delete newFilters[key];
                    this.handleFilterChange(newFilters);
                  }}
                  style={{ marginLeft: '4px', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        )}
        {dataSource.length === 0 && (
          <div className={createEmptyStateStyles(theme)}>
            No data available
          </div>
        )}
        {pagination && (
          <div className={createPaginationStyles(theme, size)}>
            <div className="pagination-info">
              Showing {((pagination.current - 1) * pagination.pageSize) + 1} to {Math.min(pagination.current * pagination.pageSize, pagination.total)} of {pagination.total} items
            </div>
            <div className="pagination-controls">
              {/* Page Size Selector */}
              {pagination.showSizeChanger && pagination.pageSizeOptions && (
                <select
                  className="page-size-selector"
                  value={pagination.pageSize}
                  onChange={(e) => {
                    const newPageSize = Number(e.target.value);
                    pagination.onChange?.(1, newPageSize);
                  }}
                >
                  {pagination.pageSizeOptions.map(size => (
                    <option key={size} value={size}>
                      {size} / page
                    </option>
                  ))}
                </select>
              )}

              {/* Navigation Buttons */}
              <Button
                variant="secondary"
                size="sm"
                disabled={pagination.current <= 1}
                onClick={() => pagination.onChange?.(pagination.current - 1, pagination.pageSize)}
                theme={theme}
              >
                Previous
              </Button>

              {/* Page Numbers */}
              {this.renderPageNumbers(pagination)}

              <Button
                variant="secondary"
                size="sm"
                disabled={pagination.current >= Math.ceil(pagination.total / pagination.pageSize)}
                onClick={() => pagination.onChange?.(pagination.current + 1, pagination.pageSize)}
                theme={theme}
              >
                Next
              </Button>

              {/* Quick Jumper */}
              {pagination.showQuickJumper && (
                <div style={{ display: 'flex', alignItems: 'center', gap: getSpacing(theme, 'xs') }}>
                  <span>Go to</span>
                  <input
                    type="number"
                    min={1}
                    max={Math.ceil(pagination.total / pagination.pageSize)}
                    defaultValue={pagination.current}
                    style={{
                      width: '50px',
                      padding: getSpacing(theme, 'xs'),
                      border: `${getBorderWidth(theme, 'thin')} solid ${getColor(theme, 'border.primary')}`,
                      borderRadius: getRadius(theme, 'sm')
                    }}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const target = e.target as HTMLInputElement;
                        const page = Math.max(1, Math.min(
                          Number(target.value),
                          Math.ceil(pagination.total / pagination.pageSize)
                        ));
                        pagination.onChange?.(page, pagination.pageSize);
                      }
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default DataGrid;
