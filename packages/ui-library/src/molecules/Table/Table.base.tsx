/**
 * Base Table Component
 * 
 * Revolutionary atomic component with single responsibility for table data display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseTableProps } from './interfaces/ITable.base';

/**
 * Base Table Component - Single Responsibility: Data Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseTable extends PureComponentBase<IBaseTableProps> {
  static displayName = 'BaseTable';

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
   * Render table header
   */
  private renderHeader = (): ReactNode => {
    const { columns, showHeader = true } = this.props;

    if (!showHeader || !columns) return null;

    return (
      <thead className="table-header">
        <tr className="table-header-row">
          {columns.map((column, index) => (
            <th
              key={column.key}
              className={`table-header-cell table-header-cell-${column.align || 'left'}`}
              style={{
                width: column.width,
                ...column.style
              }}
            >
              <div className="table-header-content">
                <span className="table-header-title">{column.title}</span>
                {column.sortable && (
                  <div className="table-header-sorter">
                    <div className="table-header-sorter-up" />
                    <div className="table-header-sorter-down" />
                  </div>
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
  private renderBody = (): ReactNode => {
    const { dataSource, columns, empty, loading } = this.props;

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

    if (!dataSource || dataSource.length === 0) {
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
        {dataSource.map((record, index) => {
          const rowKey = this.getRowKey(record, index);

          return (
            <tr key={rowKey} className="table-row">
              {columns?.map((column) => {
                const value = record[column.dataIndex];
                const content = column.render
                  ? column.render(value, record, index)
                  : value;

                return (
                  <td
                    key={column.key}
                    className={`table-cell table-cell-${column.align || 'left'}`}
                    style={{
                      width: column.width,
                      ...column.style
                    }}
                  >
                    <div className="table-cell-content">
                      {content}
                    </div>
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    );
  };

  /**
   * Render table footer
   */
  private renderFooter = (): ReactNode => {
    const { showFooter = false, footer, columns } = this.props;

    if (!showFooter || !footer) return null;

    return (
      <tfoot className="table-footer">
        <tr className="table-footer-row">
          <td colSpan={columns?.length || 1} className="table-footer-cell">
            <div className="table-footer-content">
              {footer}
            </div>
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

    if (!pagination || (typeof pagination === 'boolean' && pagination === false)) return null;

    const paginationConfig = typeof pagination === 'object' ? pagination : {};
    const {
      current = 1,
      pageSize = 10,
      total = 0,
      pageSizeOptions = [10, 20, 50, 100],
      showSizeChanger = false,
      showQuickJumper = false,
      showTotal = false
    } = paginationConfig;

    const totalPages = Math.ceil(total / pageSize);
    const hasNext = current < totalPages;
    const hasPrev = current > 1;

    return (
      <div className="table-pagination">
        {showTotal && (
          <div className="table-pagination-total">
            Total {total} items
          </div>
        )}

        <div className="table-pagination-controls">
          <button
            className="table-pagination-prev"
            disabled={!hasPrev}
            onClick={() => paginationConfig.onChange?.(current - 1, pageSize)}
          >
            Previous
          </button>

          <div className="table-pagination-pages">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (current <= 3) {
                pageNum = i + 1;
              } else if (current >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = current - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  className={`table-pagination-page ${pageNum === current ? 'active' : ''}`}
                  onClick={() => paginationConfig.onChange?.(pageNum, pageSize)}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          <button
            className="table-pagination-next"
            disabled={!hasNext}
            onClick={() => paginationConfig.onChange?.(current + 1, pageSize)}
          >
            Next
          </button>
        </div>

        {showSizeChanger && (
          <div className="table-pagination-size-changer">
            <select
              value={pageSize}
              onChange={(e) => paginationConfig.onChange?.(1, Number(e.target.value))}
            >
              {pageSizeOptions.map(size => (
                <option key={size} value={size}>
                  {size} / page
                </option>
              ))}
            </select>
          </div>
        )}

        {showQuickJumper && (
          <div className="table-pagination-quick-jumper">
            Go to
            <input
              type="number"
              min={1}
              max={totalPages}
              defaultValue={current}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const page = Number(e.currentTarget.value);
                  if (page >= 1 && page <= totalPages) {
                    paginationConfig.onChange?.(page, pageSize);
                  }
                }
              }}
            />
          </div>
        )}
      </div>
    );
  };

  /**
   * Render table content following base class component patterns
   * Uses renderContent() for clean JSX organization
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
        data-testid={testId || 'base-table'}
        className="table-container"
        style={containerStyle}
        {...this.getAriaProps()}
      >
        <table className={tableClasses} style={tableStyle}>
          {this.renderHeader()}
          {this.renderBody()}
          {this.renderFooter()}
        </table>
        {this.renderPagination()}
      </div>
    );
  }
}

export default BaseTable;
