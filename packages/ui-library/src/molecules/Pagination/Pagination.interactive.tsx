/**
 * Interactive Pagination Component
 * 
 * Revolutionary atomic component with single responsibility for interactive pagination display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractivePaginationProps } from './interfaces/IPagination.interactive';
import type { IBasePaginationProps, IPaginationItem } from './interfaces/IPagination.base';

/**
 * Interactive Pagination Component State
 */
interface IInteractivePaginationState extends IBaseComponentState {
  /** Current page number */
  current?: number;

  /** Input value for quick jumper */
  inputValue?: string;

  /** Hovered item index */
  hoveredIndex?: number | null;

  /** Focused item index */
  focusedIndex?: number | null;

  /** Auto scroll timeout ID */
  autoScrollTimeoutId?: ReturnType<typeof setTimeout>;
}

/**
 * Interactive Pagination Component - Single Responsibility: Interactive Pagination Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (current, inputValue, hoveredIndex, focusedIndex, autoScrollTimeoutId)
 * - Has side effects (event handling, keyboard navigation, auto-scrolling)
 * - Follows proper base class component decision logic
 */
export class InteractivePagination extends BaseClassComponent<IInteractivePaginationProps, IInteractivePaginationState> {
  static displayName = 'InteractivePagination';

  private paginationRef = React.createRef<HTMLDivElement>();

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractivePaginationState> {
    const { current = 1, pageSize = 10 } = this.props;

    return {
      current,
      inputValue: '',
      hoveredIndex: null,
      focusedIndex: null,
      autoScrollTimeoutId: undefined,
    };
  }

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
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    const {
      onChange,
      onPageChange,
      pageSize = 10,
      autoScrollable = false,
      scrollBehavior = 'auto',
      autoScrollDelay = 0
    } = this.props;

    this.safeSetState({ current: page });

    // Trigger change handlers
    onChange?.(page, pageSize);
    onPageChange?.(page);

    // Auto scroll to top if enabled
    if (autoScrollable && this.paginationRef.current) {
      const timeoutId = setTimeout(() => {
        this.paginationRef.current?.scrollTo({ top: 0, behavior: scrollBehavior });
      }, autoScrollDelay);

      this.safeSetState({ autoScrollTimeoutId: timeoutId });
    }
  };

  /**
   * Handle page size change
   */
  private handlePageSizeChange = (pageSize: number): void => {
    const {
      onShowSizeChange,
      onChange,
      onPageChange,
      current = 1
    } = this.props;

    this.safeSetState({ current: 1 });

    // Trigger change handlers
    onShowSizeChange?.(current, pageSize);
    onChange?.(1, pageSize);
    onPageChange?.(1);
  };

  /**
   * Handle quick jump
   */
  private handleQuickJump = (page: number): void => {
    const { onQuickJump, current = 1 } = this.props;

    if (page === current) return;

    this.safeSetState({ current: page });
    onQuickJump?.(page);
  };

  /**
   * Handle first page
   */
  private handleFirst = (): void => {
    const { onFirst, current = 1 } = this.props;

    if (current === 1) return;

    this.safeSetState({ current: 1 });
    onFirst?.();
  };

  /**
   * Handle last page
   */
  private handleLast = (): void => {
    const { onLast, current = 1, pageSize = 10 } = this.props;

    const totalPages = Math.ceil((this.props.total || 0) / pageSize);
    const lastPage = totalPages;

    if (current === lastPage) return;

    this.safeSetState({ current: lastPage });
    onLast?.();
  };

  /**
   * Handle prev page
   */
  private handlePrev = (): void => {
    const { onPrev, current = 1 } = this.props;

    if (current <= 1) return;

    this.handlePageChange(-1);
    onPrev?.();
  };

  /**
   * Handle next page
   */
  private handleNext = (): void => {
    const { onNext, current = 1, pageSize = 10 } = this.props;

    const totalPages = Math.ceil((this.props.total || 0) / pageSize);
    const lastPage = totalPages;

    if (current >= lastPage) return;

    this.handlePageChange(1);
    onNext?.();
  };

  /**
   * Handle item hover
   */
  private handleItemHover = (item: IPaginationItem, index: number): void => {
    const { hoverable = false, onItemHover } = this.props;

    if (!hoverable) return;

    this.safeSetState({ hoveredIndex: index });
    onItemHover?.(item, index);
  };

  /**
   * Handle item leave
   */
  private handleItemLeave = (): void => {
    const { hoverable = false, onItemLeave } = this.props;

    if (!hoverable) return;

    this.safeSetState({ hoveredIndex: null });
    onItemLeave?.();
  };

  /**
   * Handle quick jump input change
   */
  private handleQuickJumpChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { showQuickJumper = false } = this.props;

    if (!showQuickJumper) return;

    const page = parseInt(event.target.value) || 1;
    this.safeSetState({ inputValue: event.target.value });
    this.handleQuickJump(page);
  };

  /**
   * Handle quick jump input key down
   */
  private handleQuickJumpKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    const { showQuickJumper = false, keyboardNavigable = false } = this.props;

    if (!showQuickJumper || !keyboardNavigable) return;

    if (event.key === 'Enter') {
      const page = parseInt(this.state.inputValue) || 1;
      this.handleQuickJump(page);
    }
  };

  /**
   * Render pagination item
   */
  private renderPaginationItem = (item: IPaginationItem, index: number): ReactNode => {
    const {
      itemRender,
      variant = 'default',
      size = 'md',
      disabled = false,
      interactive = false,
      hoverable = false,
      clickable = true
    } = this.props;

    const {
      current = 1,
      hoveredIndex = null,
      focusedIndex = null
    } = this.state;

    const isActive = index === current;
    const isHovered = index === hoveredIndex;
    const isFocused = index === focusedIndex;

    const itemClasses = [
      'pagination-item',
      `pagination-item-${variant}`,
      `pagination-item-${size}`,
      isActive && 'pagination-item-active',
      isHovered && 'pagination-item-hovered',
      isFocused && 'pagination-item-focused',
      item.disabled && 'pagination-item-disabled',
      interactive && 'pagination-item-interactive',
      hoverable && 'pagination-item-hoverable',
      clickable && 'pagination-item-clickable',
      focusable && 'pagination-item-focusable'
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
        onClick={() => this.handlePageChange(index + 1)}
        onMouseEnter={() => this.handleItemHover(item, index)}
        onMouseLeave={this.handleItemLeave}
        draggable={interactive}
        aria-current={isActive ? 'page' : undefined}
      >
        {itemContent}
      </a>
    ) : (
      <button
        type="button"
        className={itemClasses}
        onClick={() => this.handlePageChange(index + 1)}
        onMouseEnter={() => this.handleItemHover(item, index)}
        onMouseLeave={this.handleItemLeave}
        disabled={item.disabled || disabled}
        draggable={interactive}
        aria-current={isActive ? 'page' : undefined}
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
        onClick={this.handlePrev}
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
        onClick={this.handleNext}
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
        onClick={this.handleFirst}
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
        onClick={this.handleLast}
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
            {size} {this.props.locale?.items_per_page || 'items per page'}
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
          value={this.state.inputValue}
          min={1}
          max={this.getTotalPages()}
          onChange={this.handleQuickJumpChange}
          onKeyDown={this.handleQuickJumpKeyDown}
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
      <span className="pagination-total-text">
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
   * Get display items
   */
  private getDisplayItems = (): IPaginationItem[] => {
    const {
      current = 1,
      pageSize = 10,
      total = 0,
      showEllipsis = false
    } = this.props;

    const totalPages = this.getTotalPages();
    const pageRange = {
      start: Math.max(1, current - 2),
      end: Math.min(totalPages, current + 2)
    };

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
        label: this.props.locale?.prev_page || 'Previous',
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
        label: this.props.locale?.next_page || 'Next',
        value: pageRange.end + 1
      });
    }

    return items;
  };

  /**
   * Render interactive pagination content following base class component patterns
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
      ariaLive,
      interactive = false,
      hoverable = false,
      clickable = true,
      focusable = false,
      keyboardNavigable = false
    } = this.props;

    const {
      hoveredIndex = null,
      focusedIndex = null
    } = this.state;

    const displayItems = this.getDisplayItems();

    // Build pagination classes based on props
    const paginationClasses = [
      'pagination',
      `pagination-${variant}`,
      `pagination-${size}`,
      disabled && 'pagination-disabled',
      simple && 'pagination-simple',
      interactive && 'pagination-interactive',
      hoverable && 'pagination-hoverable',
      clickable && 'pagination-clickable',
      focusable && 'pagination-focusable',
      keyboardNavigable && 'pagination-keyboard-navigable',
      className
    ].filter(Boolean).join(' ');

    // Pagination container styles
    const containerStyle: React.CSSProperties = {
      ...style,
    };

    return (
      <nav
        data-testid={testId || 'interactive-pagination'}
        className={paginationClasses}
        style={containerStyle}
        ref={this.paginationRef}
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
          {displayItems.map((item, index) => (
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

        <div className="pagination-navigation">
          {this.renderFirstButton()}
          {this.renderPrevButton()}
          {this.renderNextButton()}
          {this.renderLastButton()}
        </div>
      </nav>
    );
  }
}

export default InteractivePagination;
