/**
 * Base Pagination Component
 * 
 * Revolutionary atomic component with single responsibility for pagination display.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBasePaginationProps, IPaginationItem } from './interfaces/IPagination.base';

/**
 * Base Pagination Component - Single Responsibility: Pagination Display Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BasePagination extends PureComponentBase<IBasePaginationProps> {
  static displayName = 'BasePagination';

  /**
   * Calculate total pages
   */
  private getTotalPages = (): number => {
    const { total = 0, pageSize = 10 } = this.props;
    
    if (!total || !pageSize) return 0;
    
    return Math.ceil(total / pageSize);
  };

  /**
   * Get page range
   */
  private getPageRange = (): { start: number; end: number } => {
    const { current = 1, pageSize = 10 } = this.props;
    
    const totalPages = this.getTotalPages();
    const start = Math.max(1, current - 2);
    const end = Math.min(totalPages, current + 2);
    
    return { start, end };
  };

  /**
   * Render pagination item
   */
  private renderPaginationItem = (item: IPaginationItem, index: number): ReactNode => {
    const { 
      itemRender, 
      variant = 'default',
      size = 'md',
      disabled = false
    } = this.props;

    const itemClasses = [
      'pagination-item',
      `pagination-item-${variant}`,
      `pagination-item-${size}`,
      item.active && 'pagination-item-active',
      item.disabled && 'pagination-item-disabled'
    ].filter(Boolean).join(' ');

    const itemContent = itemRender ? itemRender(item, index) : (
      <span className="pagination-item-content">
        {item.label}
      </span>
    );

    const itemElement = item.href ? (
      <a
        href={item.href}
        className={itemClasses}
        onClick={item.onClick}
        aria-current={item.active ? 'page' : undefined}
      >
        {itemContent}
      </a>
    ) : (
      <button
        type="button"
        className={itemClasses}
        onClick={item.onClick}
        disabled={item.disabled || disabled}
        aria-current={item.active ? 'page' : undefined}
      >
        {itemContent}
      </button>
    );

    return (
      <li key={item.value || index} className="pagination-item-wrapper">
        {itemElement}
      </li>
    );
  };

  /**
   * Render pagination ellipsis
   */
  private renderEllipsis = (): ReactNode => {
    const { showEllipsis = true } = this.props;

    if (!showEllipsis) return null;

    return (
      <li key="ellipsis" className="pagination-ellipsis">
        <span className="pagination-ellipsis-content">...</span>
      </li>
    );
  };

  /**
   * Render prev button
   */
  private renderPrevButton = (): ReactNode => {
    const { 
      showPrevNext = true, 
      variant = 'default',
      size = 'md',
      disabled = false,
      locale
    } = this.props;

    if (!showPrevNext) return null;

    const prevClasses = [
      'pagination-prev',
      `pagination-prev-${variant}`,
      `pagination-prev-${size}`,
      disabled && 'pagination-disabled'
    ].filter(Boolean).join(' ');

    return (
      <button
        type="button"
        className={prevClasses}
        onClick={() => this.handlePageChange(-1)}
        disabled={disabled}
        aria-label={locale?.prev_page || 'Previous page'}
      >
        {locale?.prev_5 || '‹'}
      </button>
    );
  };

  /**
   * Render next button
   */
  private renderNextButton = (): ReactNode => {
    const { 
      showPrevNext = true, 
      variant = 'default',
      size = 'md',
      disabled = false,
      locale
    } = this.props;

    if (!showPrevNext) return null;

    const nextClasses = [
      'pagination-next',
      `pagination-next-${variant}`,
      `pagination-next-${size}`,
      disabled && 'pagination-disabled'
    ].filter(Boolean).join(' ');

    return (
      <button
        type="button"
        className={nextClasses}
        onClick={() => this.handlePageChange(1)}
        disabled={disabled}
        aria-label={locale?.next_page || 'Next page'}
      >
        {locale?.next_5 || '›'}
      </button>
    );
  };

  /**
   * Render first button
   */
  private renderFirstButton = (): ReactNode => {
    const { 
      showFirstLast = true, 
      variant = 'default',
      size = 'md',
      disabled = false,
      locale
    } = this.props;

    if (!showFirstLast) return null;

    const firstClasses = [
      'pagination-first',
      `pagination-first-${variant}`,
      `pagination-first-${size}`,
      disabled && 'pagination-disabled'
    ].filter(Boolean).join(' ');

    return (
      <button
        type="button"
        className={firstClasses}
        onClick={() => this.handlePageChange(1)}
        disabled={disabled}
        aria-label={locale?.first_page || 'First page'}
      >
        {locale?.first_5 || '«'}
      </button>
    );
  };

  /**
   * Render last button
   */
  private renderLastButton = (): ReactNode => {
    const { 
      showFirstLast = true, 
      variant = 'default',
      size = 'md',
      disabled = false,
      locale
    } = this.props;

    if (!showFirstLast) return null;

    const lastClasses = [
      'pagination-last',
      `pagination-last-${variant}`,
      `pagination-last-${size}`,
      disabled && 'pagination-disabled'
    ].filter(Boolean).join(' ');

    return (
      <button
        type="button"
        className={lastClasses}
        onClick={() => this.handlePageChange(this.getTotalPages())}
        disabled={disabled}
        aria-label={locale?.last_page || 'Last page'}
      >
        {locale?.last_5 || '»'}
      </button>
    );
  };

  /**
   * Render page size changer
   */
  private renderPageSizeChanger = (): ReactNode => {
    const { 
      showSizeChanger = false, 
      pageSizeOptions = [10, 20, 50, 100],
      pageSize = 10,
      variant = 'default',
      size = 'md',
      onShowSizeChange
    } = this.props;

    if (!showSizeChanger) return null;

    const changerClasses = [
      'pagination-size-changer',
      `pagination-size-changer-${variant}`,
      `pagination-size-changer-${size}`
    ].filter(Boolean).join(' ');

    return (
      <select
        className={changerClasses}
        value={pageSize}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
          const newSize = parseInt(e.target.value);
          onShowSizeChange?.(this.props.current || 1, newSize);
        }}
      >
        {pageSizeOptions.map(size => (
          <option key={size} value={size}>
            {size} {locale?.items_per_page || 'items per page'}
          </option>
        ))}
      </select>
    );
  };

  /**
   * Render quick jumper
   */
  private renderQuickJumper = (): ReactNode => {
    const { 
      showQuickJumper = false, 
      variant = 'default',
      size = 'md',
      locale
    } = this.props;

    if (!showQuickJumper) return null;

    const jumperClasses = [
      'pagination-quick-jumper',
      `pagination-quick-jumper-${variant}`,
      `pagination-quick-jumper-${size}`
    ].filter(Boolean).join(' ');

    return (
      <div className={jumperClasses}>
        <span className="pagination-quick-jumper-text">
          {locale?.jump_to || 'Go to'}
        </span>
        <input
          type="number"
          className="pagination-quick-jumper-input"
          min={1}
          max={this.getTotalPages()}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') {
              const page = parseInt(e.target.value);
              if (page >= 1 && page <= this.getTotalPages()) {
                this.handlePageChange(page);
              }
            }
          }}
        />
      </div>
    );
  };

  /**
   * Render pagination total
   */
  private renderTotal = (): ReactNode => {
    const { 
      showTotal = true, 
      total = 0,
      locale,
      totalRender
    } = this.props;

    if (!showTotal) return null;

    const totalContent = totalRender ? totalRender(total, { start: 1, end: this.getTotalPages() }) : (
      <span className="pagination-total">
        {locale?.total || 'Total'} {total} {locale?.items_per_page || 'items'}
      </span>
    );

    return (
      <div className="pagination-total-wrapper">
        {totalContent}
      </div>
    );
  };

  /**
   * Handle page change
   */
  private handlePageChange = (delta: number): void => {
    const { current = 1, onChange, onPageChange } = this.props;
    
    const newPage = Math.max(1, Math.min(current + delta, this.getTotalPages()));
    
    if (newPage !== current) {
      onChange?.(newPage, this.props.pageSize || 10);
      onPageChange?.(newPage);
    }
  };

  /**
   * Render pagination content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      current = 1,
      total = 0,
      pageSize = 10,
      showSizeChanger = false,
      showQuickJumper = false,
      showTotal = false,
      showTitle = false,
      showFirstLast = false,
      showPrevNext = true,
      showEllipsis = false,
      variant = 'default',
      size = 'md',
      disabled = false,
      simple = false,
      itemRender,
      locale,
      className,
      testId,
      style,
      ariaLabel,
      ariaDescribedBy,
      ariaLive
    } = this.props;

    const totalPages = this.getTotalPages();
    const pageRange = this.getPageRange();

    // Build pagination classes based on props
    const paginationClasses = [
      'pagination',
      `pagination-${variant}`,
      `pagination-${size}`,
      disabled && 'pagination-disabled',
      simple && 'pagination-simple',
      className
    ].filter(Boolean).join(' ');

    // Pagination container styles
    const containerStyle: React.CSSProperties = {
      ...style,
    };

    // Generate pagination items
    const items: IPaginationItem[] = [];
    
    // Add ellipsis if needed
    if (showEllipsis && pageRange.start > 1) {
      items.push({
        type: 'ellipsis',
        label: '...',
        value: 'ellipsis'
      });
    }

    // Add prev button
    if (pageRange.start > 1) {
      items.push({
        type: 'prev',
        label: locale?.prev_page || 'Previous',
        value: pageRange.start - 1
      });
    }

    // Add page items
    for (let i = pageRange.start; i <= pageRange.end; i++) {
      items.push({
        type: 'page',
        label: i.toString(),
        value: i,
        active: i === current
      });
    }

    // Add next button
    if (pageRange.end < totalPages) {
      items.push({
        type: 'next',
        label: locale?.next_page || 'Next',
        value: pageRange.end + 1
      });
    }

    // Add first button
    if (showFirstLast) {
      items.push({
        type: 'first',
        label: locale?.first_page || 'First',
        value: 1
      });
    }

    // Add last button
    if (showFirstLast) {
      items.push({
        type: 'last',
        label: locale?.last_page || 'Last',
        value: totalPages
      });
    }

    return (
      <nav 
        data-testid={testId || 'base-pagination'} 
        className={paginationClasses}
        style={containerStyle}
        aria-label={ariaLabel || 'Pagination navigation'}
        aria-describedby={ariaDescribedBy}
        aria-live={ariaLive}
        role="navigation"
        {...this.getAriaProps()}
      >
        {showTitle && (
          <div className="pagination-title">
            Pagination
          </div>
        )}
        
        <ul className="pagination-list">
          {items.map((item, index) => (
            <React.Fragment key={item.value || index}>
              {this.renderPaginationItem(item, index)}
            </React.Fragment>
          ))}
        </ul>
        
        <div className="pagination-controls">
          {this.renderPageSizeChanger()}
          {this.renderQuickJumper()}
          {this.renderTotal()}
        </div>
      </nav>
    );
  }
}

export default BasePagination;
