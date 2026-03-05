/**
 * Interactive Table Component
 * 
 * Revolutionary atomic component with single responsibility for interactive table display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveTableProps } from './interfaces/ITable.interactive';

/**
 * Interactive Table Component State
 */
interface IInteractiveTableState extends IBaseComponentState {
    /** Selected row keys */
    selectedRowKeys?: string[];
    
    /** Expanded row keys */
    expandedRowKeys?: string[];
    
    /** Sort state */
    sortState?: Record<string, 'asc' | 'desc' | null>;
    
    /** Filter state */
    filterState?: Record<string, any[]>;
    
    /** Column widths */
    columnWidths?: Record<string, number>;
    
    /** Hovered row index */
    hoveredRowIndex?: number;
    
    /** Focused cell position */
    focusedCell?: { rowIndex: number; columnKey: string };
}

/**
 * Interactive Table Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (selectedRowKeys, expandedRowKeys, sortState, filterState, columnWidths, hoveredRowIndex, focusedCell)
 * - Has side effects (event handling, sorting, filtering, selection, expansion)
 * - Follows proper base class component decision logic
 */
export class InteractiveTable extends BaseClassComponent<IInteractiveTableProps, IInteractiveTableState> {
  static displayName = 'InteractiveTable';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveTableState> {
    return {
      selectedRowKeys: this.props.rowSelection?.selectedRowKeys || [],
      expandedRowKeys: this.props.expandedRowKeys || [],
      sortState: this.props.sortState || {},
      filterState: this.props.filterState || {},
      columnWidths: {},
      hoveredRowIndex: -1,
      focusedCell: undefined,
    };
  }

  /**
   * Get row key for data record
   */
  private getRowKey = (record: any, index: number): string => {
    const { rowKey } = this.props;
    
    if (typeof rowKey === 'string') {
      return record[rowKey] || `row-${index}`;
    }
    
    if (typeof rowKey === 'function') {
      return rowKey(record);
    }
    
    return `row-${index}`;
  };

  /**
   * Handle row click
   */
  private handleRowClick = (record: any, index: number, event: React.MouseEvent) => {
    const { rowClickable = false, onRowClick, onRowSelect, rowSelection } = this.props;
    
    if (!rowClickable) return;

    // Handle selection
    if (rowSelection) {
      const rowKey = this.getRowKey(record, index);
      const { selectedRowKeys = [] } = this.state;
      const { type } = rowSelection;

      let newSelectedKeys: string[];
      
      if (type === 'radio') {
        newSelectedKeys = [rowKey];
      } else {
        // checkbox
        if (selectedRowKeys.includes(rowKey)) {
          newSelectedKeys = selectedRowKeys.filter(key => key !== rowKey);
        } else {
          newSelectedKeys = [...selectedRowKeys, rowKey];
        }
      }

      this.safeSetState({ selectedRowKeys: newSelectedKeys });
      
      const selectedRows = this.props.dataSource?.filter((record, idx) => 
        newSelectedKeys.includes(this.getRowKey(record, idx))
      ) || [];

      onRowSelect?.(newSelectedKeys, selectedRows);
      rowSelection.onChange?.(newSelectedKeys, selectedRows);
    }

    onRowClick?.(record, index, event);
  };

  /**
   * Handle row double click
   */
  private handleRowDoubleClick = (record: any, index: number, event: React.MouseEvent) => {
    const { onRowDoubleClick } = this.props;
    onRowDoubleClick?.(record, index, event);
  };

  /**
   * Handle row expansion
   */
  private handleRowExpand = (record: any, expanded: boolean) => {
    const { onExpand, expandable = false } = this.props;
    
    if (!expandable) return;

    const rowKey = this.getRowKey(record, 0);
    const { expandedRowKeys = [] } = this.state;

    let newExpandedKeys: string[];
    if (expanded) {
      newExpandedKeys = [...expandedRowKeys, rowKey];
    } else {
      newExpandedKeys = expandedRowKeys.filter(key => key !== rowKey);
    }

    this.safeSetState({ expandedRowKeys: newExpandedKeys });
    onExpand?.(expanded, record);
  };

  /**
   * Handle column sort
   */
  private handleColumnSort = (columnKey: string) => {
    const { onSort, columns } = this.props;
    const { sortState = {} } = this.state;

    const column = columns?.find(col => col.key === columnKey);
    if (!column?.sortable) return;

    const currentDirection = sortState[columnKey];
    let newDirection: 'asc' | 'desc' | null;

    if (currentDirection === null) {
      newDirection = 'asc';
    } else if (currentDirection === 'asc') {
      newDirection = 'desc';
    } else {
      newDirection = null;
    }

    const newSortState = { ...sortState, [columnKey]: newDirection };
    this.safeSetState({ sortState: newSortState });
    onSort?.(columnKey, newDirection);
  };

  /**
   * Handle column filter
   */
  private handleColumnFilter = (columnKey: string, filters: any[]) => {
    const { onFilter, columns } = this.props;
    const { filterState = {} } = this.state;

    const column = columns?.find(col => col.key === columnKey);
    if (!column?.filterable) return;

    const newFilterState = { ...filterState, [columnKey]: filters };
    this.safeSetState({ filterState: newFilterState });
    onFilter?.(columnKey, filters);
  };

  /**
   * Handle column resize
   */
  private handleColumnResize = (columnKey: string, width: number) => {
    const { onResizeColumn, columnResizable = false } = this.props;
    
    if (!columnResizable) return;

    const { columnWidths = {} } = this.state;
    const newColumnWidths = { ...columnWidths, [columnKey]: width };
    
    this.safeSetState({ columnWidths: newColumnWidths });
    onResizeColumn?.(columnKey, width);
  };

  /**
   * Handle row hover
   */
  private handleRowHover = (index: number, hovered: boolean) => {
    this.safeSetState({ hoveredRowIndex: hovered ? index : -1 });
  };

  /**
   * Handle cell focus
   */
  private handleCellFocus = (rowIndex: number, columnKey: string) => {
    this.safeSetState({ focusedCell: { rowIndex, columnKey } });
  };

  /**
   * Handle cell blur
   */
  private handleCellBlur = () => {
    this.safeSetState({ focusedCell: undefined });
  };

  /**
   * Get sorted data
   */
  private getSortedData = (data: any[]): any[] => {
    const { sortState = {} } = this.state;
    const { columns } = this.props;

    if (!data || Object.keys(sortState).length === 0) return data;

    const sortedColumns = Object.entries(sortState)
      .filter(([_, direction]) => direction !== null)
      .sort(([_, a], [__, b]) => {
        // Sort by order of columns definition
        const aIndex = columns?.findIndex(col => col.key === a) || 0;
        const bIndex = columns?.findIndex(col => col.key === b) || 0;
        return aIndex - bIndex;
      });

    return [...data].sort((a, b) => {
      for (const [columnKey, direction] of sortedColumns) {
        const aValue = a[columnKey];
        const bValue = b[columnKey];

        if (aValue === bValue) continue;

        let comparison = 0;
        if (aValue < bValue) comparison = -1;
        if (aValue > bValue) comparison = 1;

        return direction === 'desc' ? -comparison : comparison;
      }
      return 0;
    });
  };

  /**
   * Get filtered data
   */
  private getFilteredData = (data: any[]): any[] => {
    const { filterState = {} } = this.props;

    if (!data || Object.keys(filterState).length === 0) return data;

    return data.filter(record => {
      return Object.entries(filterState).every(([columnKey, filters]) => {
        if (!filters || filters.length === 0) return true;
        
        const value = record[columnKey];
        return filters.some(filter => {
          if (typeof filter === 'string') {
            return String(value).toLowerCase().includes(filter.toLowerCase());
          }
          if (typeof filter === 'function') {
            return filter(value);
          }
          return value === filter;
        });
      });
    });
  };

  /**
   * Render table header
   */
  private renderHeader = (): ReactNode => {
    const { columns, showHeader = true, columnResizable = false } = this.props;
    const { sortState = {}, columnWidths = {} } = this.state;

    if (!showHeader || !columns) return null;

    return (
      <thead className="table-header">
        <tr className="table-header-row">
          {columns.map((column, index) => {
            const sortDirection = sortState[column.key];
            const width = columnWidths[column.key] || column.width;

            return (
              <th
                key={column.key}
                className={`table-header-cell table-header-cell-${column.align || 'left'} ${
                  column.sortable ? 'table-header-sortable' : ''
                } ${column.resizable ? 'table-header-resizable' : ''}`}
                style={{
                  width,
                  ...column.style
                }}
                onClick={() => column.sortable && this.handleColumnSort(column.key)}
              >
                <div className="table-header-content">
                  <span className="table-header-title">{column.title}</span>
                  {column.sortable && (
                    <div className="table-header-sorter">
                      <div 
                        className={`table-header-sorter-up ${sortDirection === 'asc' ? 'active' : ''}`}
                      />
                      <div 
                        className={`table-header-sorter-down ${sortDirection === 'desc' ? 'active' : ''}`}
                      />
                    </div>
                  )}
                </div>
                {column.resizable && (
                  <div
                    className="table-header-resizer"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      // Column resize logic would go here
                    }}
                  />
                )}
              </th>
            );
          })}
        </tr>
      </thead>
    );
  };

  /**
   * Render table body
   */
  private renderBody = (): ReactNode => {
    const { 
      dataSource, 
      columns, 
      empty, 
      loading, 
      rowClickable = false,
      expandable = false,
      expandedRowRender,
      rowSelection
    } = this.props;

    const { selectedRowKeys = [], expandedRowKeys = [], hoveredRowIndex = -1, focusedCell } = this.state;

    // Apply filters and sorting
    const filteredData = this.getFilteredData(dataSource || []);
    const sortedData = this.getSortedData(filteredData);

    if (loading) {
      return (
        <tbody className="table-body">
          <tr className="table-loading-row">
            <td colSpan={columns?.length || 1} className="table-loading-cell">
              <div className="table-loading-content">
                <div className="table-loading-spinner" />
                <span>Loading...</span>
              </div>
            </td>
          </tr>
        </tbody>
      );
    }

    if (!sortedData || sortedData.length === 0) {
      return (
        <tbody className="table-body">
          <tr className="table-empty-row">
            <td colSpan={columns?.length || 1} className="table-empty-cell">
              <div className="table-empty-content">
                {empty || <span>No data available</span>}
              </div>
            </td>
          </tr>
        </tbody>
      );
    }

    return (
      <tbody className="table-body">
        {sortedData.map((record, index) => {
          const rowKey = this.getRowKey(record, index);
          const isSelected = selectedRowKeys.includes(rowKey);
          const isExpanded = expandedRowKeys.includes(rowKey);
          const isHovered = hoveredRowIndex === index;

          return (
            <React.Fragment key={rowKey}>
              <tr
                className={`table-row ${isSelected ? 'table-row-selected' : ''} ${
                  isHovered ? 'table-row-hovered' : ''
                } ${rowClickable ? 'table-row-clickable' : ''}`}
                onClick={(e) => this.handleRowClick(record, index, e)}
                onDoubleClick={(e) => this.handleRowDoubleClick(record, index, e)}
                onMouseEnter={() => this.handleRowHover(index, true)}
                onMouseLeave={() => this.handleRowHover(index, false)}
              >
                {rowSelection && (
                  <td className="table-cell table-cell-selection">
                    <input
                      type={rowSelection.type}
                      checked={isSelected}
                      disabled={rowSelection.getCheckboxProps?.(record)?.disabled}
                      onChange={() => this.handleRowClick(record, index, {} as React.MouseEvent)}
                    />
                  </td>
                )}
                {expandable && (
                  <td className="table-cell table-cell-expand">
                    <button
                      className="table-expand-button"
                      onClick={() => this.handleRowExpand(record, !isExpanded)}
                    >
                      {isExpanded ? '−' : '+'}
                    </button>
                  </td>
                )}
                {columns?.map((column) => {
                  const value = record[column.dataIndex];
                  const content = column.render 
                    ? column.render(value, record, index)
                    : value;

                  const isFocused = focusedCell?.rowIndex === index && focusedCell?.columnKey === column.key;

                  return (
                    <td
                      key={column.key}
                      className={`table-cell table-cell-${column.align || 'left'} ${
                        isFocused ? 'table-cell-focused' : ''
                      }`}
                      style={{
                        width: column.width,
                        ...column.style
                      }}
                      onFocus={() => this.handleCellFocus(index, column.key)}
                      onBlur={this.handleCellBlur}
                    >
                      <div className="table-cell-content">
                        {content}
                      </div>
                    </td>
                  );
                })}
              </tr>
              {expandable && isExpanded && expandedRowRender && (
                <tr className="table-row-expanded">
                  <td colSpan={columns?.length || 1} className="table-cell-expanded">
                    {expandedRowRender(record, index, 1, true)}
                  </td>
                </tr>
              )}
            </React.Fragment>
          );
        })}
      </tbody>
    );
  };

  /**
   * Render table content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      tableVariant = 'default',
      tableSize = 'md',
      bordered = false,
      responsive = false,
      scroll,
      className,
      testId,
      style
    } = this.props;

    // Build table classes based on props
    const tableClasses = [
      'table',
      `table-${tableVariant}`,
      `table-${tableSize}`,
      bordered && 'table-bordered',
      responsive && 'table-responsive',
      className
    ].filter(Boolean).join(' ');

    // Table container styles
    const containerStyle: React.CSSProperties = {
      overflow: scroll ? 'auto' : 'visible',
      ...style
    };

    // Table styles
    const tableStyle: React.CSSProperties = {
      width: scroll?.x ? '100%' : undefined,
      minWidth: scroll?.x,
      ...style
    };

    return (
      <div 
        data-testid={testId || 'interactive-table'} 
        className="table-container"
        style={containerStyle}
        {...this.getAriaProps()}
      >
        <table className={tableClasses} style={tableStyle}>
          {this.renderHeader()}
          {this.renderBody()}
        </table>
      </div>
    );
  }
}

export default InteractiveTable;
