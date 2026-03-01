/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IPaginationProps, IPaginationState, IPaginationItem, PaginationItemType } from './interfaces/IPagination';
import {
  createPaginationStyles,
  createResponsiveStyles,
  createPaginationAnimations
} from './styles/Pagination.styles';

/**
 * Pagination Component
 * 
 * Enterprise-grade pagination component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Pagination extends React.PureComponent<IPaginationProps, IPaginationState> {
  static defaultProps: Partial<IPaginationProps> = {
    current: 1,
    defaultCurrent: 1,
    defaultPageSize: 10,
    pageSize: 10,
    showSizeChanger: false,
    showQuickJumper: false,
    showTotal: false,
    showTitle: true,
    showFirstLast: true,
    showPrevNext: true,
    showEllipsis: true,
    variant: 'default',
    size: 'md',
    disabled: false,
    simple: false,
    pageSizeOptions: [10, 20, 50, 100],
    locale: {
      items_per_page: 'items per page',
      jump_to: 'Go to',
      page: 'Page',
      prev_page: 'Previous Page',
      next_page: 'Next Page',
      prev_5: 'Previous 5 Pages',
      next_5: 'Next 5 Pages',
      prev_3: 'Previous 3 Pages',
      next_3: 'Next 3 Pages'
    },
    ariaLive: 'polite'
  };

  constructor(props: IPaginationProps) {
    super(props);

    this.state = {
      isMounted: false,
      current: props.current || props.defaultCurrent || 1,
      pageSize: props.pageSize || props.defaultPageSize || 10,
      inputValue: String(props.current || props.defaultCurrent || 1),
      items: this.generatePaginationItems(props)
    };
  }

  /**
   * Component did mount - set up pagination
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IPaginationProps): void {
    const { current, total, pageSize } = this.props;
    const { current: stateCurrent } = this.state;

    if (prevProps.current !== current && current !== undefined) {
      this.setState({
        current,
        inputValue: String(current),
        items: this.generatePaginationItems(this.props)
      });
    }

    if (prevProps.total !== total || prevProps.pageSize !== pageSize) {
      this.setState({ items: this.generatePaginationItems(this.props) });
    }

    if (prevProps.current !== current && current === undefined && stateCurrent !== this.state.current) {
      this.setState({
        inputValue: String(this.state.current),
        items: this.generatePaginationItems(this.props)
      });
    }
  }

  /**
   * Component will unmount - clean up pagination
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Generate pagination items
   */
  private generatePaginationItems = (props: IPaginationProps): IPaginationItem[] => {
    const { total, showFirstLast = true, showPrevNext = true, showEllipsis = true } = props;
    const current = props.current || this.state.current;
    const items: IPaginationItem[] = [];

    if (total <= 1) return items;

    // First button
    if (showFirstLast) {
      items.push({
        type: 'first',
        label: '«',
        disabled: current === 1
      });
    }

    // Previous button
    if (showPrevNext) {
      items.push({
        type: 'prev',
        label: '‹',
        disabled: current === 1
      });
    }

    // Page numbers
    const pageNumbers = this.getPageNumbers(current, total, showEllipsis);
    pageNumbers.forEach(page => {
      if (page === '...') {
        items.push({
          type: 'ellipsis',
          label: '...',
          disabled: true
        });
      } else {
        items.push({
          type: 'page',
          value: page as number,
          label: String(page),
          active: page === current
        });
      }
    });

    // Next button
    if (showPrevNext) {
      items.push({
        type: 'next',
        label: '›',
        disabled: current === total
      });
    }

    // Last button
    if (showFirstLast) {
      items.push({
        type: 'last',
        label: '»',
        disabled: current === total
      });
    }

    return items;
  };

  /**
   * Get page numbers with ellipsis
   */
  private getPageNumbers = (current: number, total: number, showEllipsis: boolean): (number | string)[] => {
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    if (!showEllipsis) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const pages: (number | string)[] = [];
    const left = current - 2;
    const right = current + 2;

    if (current <= 4) {
      // Show first few pages
      for (let i = 1; i <= 5; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(total);
    } else if (current >= total - 3) {
      // Show last few pages
      pages.push(1);
      pages.push('...');
      for (let i = total - 4; i <= total; i++) {
        pages.push(i);
      }
    } else {
      // Show pages around current
      pages.push(1);
      pages.push('...');
      for (let i = left; i <= right; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(total);
    }

    return pages;
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    const { disabled, onChange } = this.props;
    const { pageSize } = this.state;

    if (disabled) return;

    this.setState({
      current: page,
      inputValue: String(page),
      items: this.generatePaginationItems(this.props)
    });

    onChange?.(page, pageSize);
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: IPaginationItem): void => {
    const { disabled } = this.props;
    const { current } = this.state;

    if (disabled || item.disabled) return;

    switch (item.type) {
      case 'page':
        if (item.value !== current) {
          this.handlePageChange(item.value as number);
        }
        break;
      case 'first':
        if (current !== 1) {
          this.handlePageChange(1);
        }
        break;
      case 'last':
        const { total } = this.props;
        if (current !== total) {
          this.handlePageChange(total);
        }
        break;
      case 'prev':
        if (current > 1) {
          this.handlePageChange(current - 1);
        }
        break;
      case 'next':
        const { total: totalPages } = this.props;
        if (current < totalPages) {
          this.handlePageChange(current + 1);
        }
        break;
      case 'ellipsis':
        // Do nothing for ellipsis
        break;
    }
  };

  /**
   * Handle page size change
   */
  private handlePageSizeChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const { disabled, onShowSizeChange } = this.props;
    const newPageSize = Number(event.target.value);
    const { current } = this.state;

    if (disabled) return;

    this.setState({ pageSize: newPageSize });
    onShowSizeChange?.(current, newPageSize);
  };

  /**
   * Handle quick jumper input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ inputValue: event.target.value });
  };

  /**
   * Handle quick jumper input key press
   */
  private handleInputKeyPress = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      const { total } = this.props;
      const page = Number(this.state.inputValue);

      if (page >= 1 && page <= total && page !== this.state.current) {
        this.handlePageChange(page);
      } else {
        // Reset input if invalid
        this.setState({ inputValue: String(this.state.current) });
      }
    }
  };

  /**
   * Render pagination item
   */
  private renderItem = (item: IPaginationItem, index: number): ReactNode => {
    const { itemRender, showTitle } = this.props;
    const { current } = this.state;

    let content = item.label;
    let title = '';

    switch (item.type) {
      case 'page':
        title = showTitle ? `Page ${item.value}` : '';
        break;
      case 'first':
        title = showTitle ? 'First Page' : '';
        break;
      case 'last':
        title = showTitle ? 'Last Page' : '';
        break;
      case 'prev':
        title = showTitle ? 'Previous Page' : '';
        break;
      case 'next':
        title = showTitle ? 'Next Page' : '';
        break;
      case 'ellipsis':
        title = '';
        break;
    }

    if (itemRender) {
      content = itemRender(
        item.value as number,
        item.type,
        content
      );
    }

    return (
      <button
        key={index}
        type="button"
        className={`pagination-item ${item.active ? 'active' : ''} ${item.disabled ? 'disabled' : ''} ${item.type === 'ellipsis' ? 'ellipsis' : ''}`}
        disabled={item.disabled}
        title={title}
        onClick={() => this.handleItemClick(item)}
        aria-current={item.active ? 'true' : undefined}
        aria-label={title}
      >
        {content}
      </button>
    );
  };

  /**
   * Render total items
   */
  private renderTotal = (): ReactNode => {
    const { total, totalRender } = this.props;
    const { current, pageSize } = this.state;

    const start = (current - 1) * pageSize + 1;
    const end = Math.min(current * pageSize, total);

    if (totalRender) {
      return totalRender(total, [start, end]);
    }

    return (
      <span className="pagination-total">
        {start}-{end} of {total} items
      </span>
    );
  };

  /**
   * Render size changer
   */
  private renderSizeChanger = (): ReactNode => {
    const { disabled, pageSizeOptions = [10, 20, 50, 100], locale } = this.props;
    const { pageSize } = this.state;

    return (
      <div className="pagination-size-changer">
        <span className="pagination-label">{locale?.items_per_page}</span>
        <select
          className="pagination-select"
          value={pageSize}
          onChange={this.handlePageSizeChange}
          disabled={disabled}
        >
          {pageSizeOptions.map(size => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
    );
  };

  /**
   * Render quick jumper
   */
  private renderQuickJumper = (): ReactNode => {
    const { disabled, locale } = this.props;
    const { inputValue } = this.state;

    return (
      <div className="pagination-quick-jumper">
        <span className="pagination-label">{locale?.jump_to}</span>
        <input
          type="text"
          className="pagination-input"
          value={inputValue}
          onChange={this.handleInputChange}
          onKeyPress={this.handleInputKeyPress}
          disabled={disabled}
        />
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
          🚨 Pagination Error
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
      total,
      variant = 'default',
      size = 'md',
      disabled = false,
      simple = false,
      showSizeChanger = false,
      showQuickJumper = false,
      showTotal = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, items } = this.state;

    if (!isMounted || total <= 1) {
      return null;
    }

    const paginationStyles = createPaginationStyles(theme, {
      variant,
      size,
      disabled,
      simple,
      showSizeChanger,
      showQuickJumper,
      showTotal
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createPaginationAnimations();

    return (
      <nav
        className={css`${paginationStyles} ${responsiveStyles} ${animations}`}
        role="navigation"
        aria-label={ariaLabel || 'Pagination navigation'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <div className={`pagination-container ${className || ''}`}>
          <div className="pagination-list">
            {items.map(this.renderItem)}
          </div>

          {showTotal && (
            <div className="pagination-info">
              {this.renderTotal()}
            </div>
          )}

          {(showSizeChanger || showQuickJumper) && (
            <div className="pagination-options">
              {showSizeChanger && this.renderSizeChanger()}
              {showQuickJumper && this.renderQuickJumper()}
            </div>
          )}
        </div>
      </nav>
    );
  }
}

export default Pagination;
