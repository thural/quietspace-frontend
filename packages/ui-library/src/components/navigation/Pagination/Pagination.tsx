
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../base/BaseClassComponent';
import { IPaginationProps, IPaginationConfig } from './interfaces';
import {
  paginationContainerStyles,
  paginationButtonStyles,
  paginationNumberStyles,
  paginationIconStyles,
  paginationTotalStyles,
  paginationJumperStyles,
  paginationJumperInputStyles,
  paginationSizerStyles,
  paginationSizerSelectStyles,
  paginationResponsiveStyles
} from './styles';

/**
 * Pagination Component
 * 
 * Enterprise-grade pagination component with comprehensive theme integration,
 * page size options, quick jumpers, and responsive design.
 */
export class Pagination extends BaseClassComponent<IPaginationProps, IBaseComponentState> {
  static defaultProps: Partial<IPaginationProps> = {
    size: 'medium',
    showPageNumbers: true,
    maxPageNumbers: 5,
    disabled: false,
  };

  protected override getInitialState(): Partial<IBaseComponentState> {
    return {};
  }

  /**
   * Calculate total pages
   */
  private getTotalPages = (): number => {
    const { pagination } = this.props;
    return Math.ceil(pagination.total / pagination.pageSize);
  };

  /**
   * Get page range for display
   */
  private getPageRange = (): [number, number] => {
    const { pagination } = this.props;
    const currentPage = pagination.current;

    return [
      (currentPage - 1) * pagination.pageSize + 1,
      Math.min(currentPage * pagination.pageSize, pagination.total)
    ];
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    const { pagination, onChange } = this.props;
    const totalPages = this.getTotalPages();

    if (page < 1 || page > totalPages || page === pagination.current) {
      return;
    }

    if (onChange) {
      onChange(page, pagination.pageSize);
    }
  };

  /**
   * Handle page size change
   */
  private handlePageSizeChange = (pageSize: number): void => {
    const { pagination, onChange } = this.props;
    const totalPages = Math.ceil(pagination.total / pageSize);
    const newPage = Math.min(pagination.current, totalPages);

    if (onChange) {
      onChange(newPage, pageSize);
    }
  };

  /**
   * Get visible page numbers
   */
  private getVisiblePageNumbers = (): number[] => {
    const { pagination, maxPageNumbers } = this.props;
    const totalPages = this.getTotalPages();
    const currentPage = pagination.current;
    const maxPageNumbersValue = maxPageNumbers || 5;

    if (totalPages <= maxPageNumbersValue) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const halfMax = Math.floor(maxPageNumbersValue / 2);
    let start = Math.max(1, currentPage - halfMax);
    let end = Math.min(totalPages, start + maxPageNumbersValue - 1);

    if (end - start + 1 < maxPageNumbersValue) {
      start = Math.max(1, end - maxPageNumbersValue + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  /**
   * Main render method with theme integration
   */
  protected override renderContent(): ReactNode {
    const {
      pagination,
      size = 'medium',
      disabled,
      showPageNumbers = true,
      maxPageNumbers = 5,
      className,
      testId,
      theme
    } = this.props;

    if (!theme) {
      throw new Error('Pagination component requires a theme prop');
    }

    const totalPages = this.getTotalPages();
    const containerStyles = [
      paginationContainerStyles(theme),
      paginationResponsiveStyles(theme),
      className || ''
    ].join(' ');

    return (
      <div
        className={containerStyles}
        data-testid={testId || 'pagination'}
      >
        {/* First/Last buttons */}
        {pagination.showFirstLast && (
          <>
            {this.renderFirstButton(theme, size, disabled)}
            {this.renderLastButton(theme, size, disabled)}
          </>
        )}

        {/* Prev/Next buttons */}
        {pagination.showPrevNext && (
          <>
            {this.renderPrevButton(theme, size, disabled)}
            {this.renderNextButton(theme, size, disabled)}
          </>
        )}

        {/* Page numbers */}
        {showPageNumbers && this.renderPageNumbers(theme, size, disabled, maxPageNumbers)}

        {/* Total items */}
        {pagination.showTotal && this.renderTotal(theme)}

        {/* Quick jumper */}
        {pagination.showQuickJumper && this.renderQuickJumper(theme)}

        {/* Size changer */}
        {pagination.showSizeChanger && this.renderSizeChanger(theme)}
      </div>
    );
  }

  /**
   * Render first button
   */
  private renderFirstButton = (theme: any, size: string, disabled: boolean): ReactNode => {
    const { pagination } = this.props;
    const totalPages = this.getTotalPages();
    const isFirst = pagination.current === 1;

    return (
      <button
        className={paginationButtonStyles(theme, size, isFirst || disabled, false)}
        disabled={isFirst || disabled}
        onClick={() => this.handlePageChange(1)}
        aria-label="First page"
        title="Go to first page"
      >
        <span className={paginationIconStyles(theme, size)}>«</span>
      </button>
    );
  };

  /**
   * Render last button
   */
  private renderLastButton = (theme: any, size: string, disabled: boolean): ReactNode => {
    const { pagination } = this.props;
    const totalPages = this.getTotalPages();
    const isLast = pagination.current === totalPages;

    return (
      <button
        className={paginationButtonStyles(theme, size, isLast || disabled, false)}
        disabled={isLast || disabled}
        onClick={() => this.handlePageChange(totalPages)}
        aria-label="Last page"
        title="Go to last page"
      >
        <span className={paginationIconStyles(theme, size)}>»</span>
      </button>
    );
  };

  /**
   * Render prev button
   */
  private renderPrevButton = (theme: any, size: string, disabled: boolean): ReactNode => {
    const { pagination } = this.props;
    const isFirst = pagination.current === 1;

    return (
      <button
        className={paginationButtonStyles(theme, size, isFirst || disabled, false)}
        disabled={isFirst || disabled}
        onClick={() => this.handlePageChange(pagination.current - 1)}
        aria-label="Previous page"
        title="Go to previous page"
      >
        <span className={paginationIconStyles(theme, size)}>‹</span>
      </button>
    );
  };

  /**
   * Render next button
   */
  private renderNextButton = (theme: any, size: string, disabled: boolean): ReactNode => {
    const { pagination } = this.props;
    const totalPages = this.getTotalPages();
    const isLast = pagination.current === totalPages;

    return (
      <button
        className={paginationButtonStyles(theme, size, isLast || disabled, false)}
        disabled={isLast || disabled}
        onClick={() => this.handlePageChange(pagination.current + 1)}
        aria-label="Next page"
        title="Go to next page"
      >
        <span className={paginationIconStyles(theme, size)}>›</span>
      </button>
    );
  };

  /**
   * Render page numbers
   */
  private renderPageNumbers = (theme: any, size: string, disabled: boolean, maxPageNumbers: number): ReactNode => {
    const { pagination } = this.props;
    const totalPages = this.getTotalPages();
    const currentPage = pagination.current;

    // Calculate page range
    let startPage = Math.max(1, currentPage - Math.floor(maxPageNumbers / 2));
    let endPage = Math.min(totalPages, startPage + maxPageNumbers - 1);

    if (endPage - startPage + 1 < maxPageNumbers) {
      startPage = Math.max(1, endPage - maxPageNumbers + 1);
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          className={paginationNumberStyles(theme, size, i === currentPage, disabled)}
          onClick={() => this.handlePageChange(i)}
          aria-current={i === currentPage ? 'page' : undefined}
          aria-label={`Go to page ${i}`}
        >
          {i}
        </button>
      );
    }

    return <div className={paginationContainerStyles(theme)}>{pages}</div>;
  };

  /**
   * Render total items
   */
  private renderTotal = (theme: any): ReactNode => {
    const { pagination } = this.props;
    const range = this.getPageRange();

    return (
      <span className={paginationTotalStyles(theme)}>
        {pagination.totalTemplate ?
          pagination.totalTemplate(pagination.total, range) :
          `${range[0]}-${range[1]} of ${pagination.total} items`
        }
      </span>
    );
  };

  /**
   * Render quick jumper
   */
  private renderQuickJumper = (theme: any): ReactNode => {
    const { pagination } = this.props;
    const totalPages = this.getTotalPages();

    return (
      <div className={paginationJumperStyles(theme)}>
        <span>Go to</span>
        <input
          type="number"
          min={1}
          max={totalPages}
          defaultValue={pagination.current}
          onChange={(e) => {
            const page = parseInt(e.target.value);
            if (page >= 1 && page <= totalPages) {
              this.handlePageChange(page);
            }
          }}
          className={paginationJumperInputStyles(theme)}
          aria-label="Page number"
        />
      </div>
    );
  };

  /**
   * Render size changer
   */
  private renderSizeChanger = (theme: any): ReactNode => {
    const { pagination } = this.props;
    const { pageSize, pageSizeOptions = [10, 20, 50, 100] } = pagination;

    return (
      <div className={paginationSizerStyles(theme)}>
        <select
          value={pageSize}
          onChange={(e) => {
            const newPageSize = parseInt(e.target.value);
            this.handlePageSizeChange(newPageSize);
          }}
          className={paginationSizerSelectStyles(theme)}
          aria-label="Page size"
        >
          {pageSizeOptions.map(size => (
            <option key={size} value={size}>
              {pagination.pageSizeTemplate ?
                pagination.pageSizeTemplate(size) :
                `${size} / page`
              }
            </option>
          ))}
        </select>
      </div>
    );
  };

  /**
   * Render total items
   */
  private renderTotal = (): ReactNode => {
    const { pagination, renderTotal, showTotal } = this.props;
    const theme = useTheme();

    if (!showTotal) return null;

    const range = this.getPageRange();
    const totalText = renderTotal ? (
      renderTotal(pagination.total, range)
    ) : (
      <span css={paginationTotalStyles(theme)}>
        {pagination.totalTemplate?.(pagination.total, range) || `${range[0]}-${range[1]} of ${pagination.total} items`}
      </span>
    );

    return <div>{totalText}</div>;
  };

  override render(): ReactNode {
    const {
      pagination,
      size = 'medium',
      className,
      testId,
      id,
      onClick,
      style,
      showPageNumbers = true,
      showFirstLast = false,
      showPrevNext = true,
      disabled = false,
    } = this.props;

    const totalPages = this.getTotalPages();
    const hasMultiplePages = totalPages > 1;
    const theme = useTheme();

    return (
      <div
        css={[
          paginationContainerStyles(theme, size),
          paginationResponsiveStyles(theme)
        ]}
        className={className}
        data-testid={testId}
        id={id?.toString()}
        onClick={onClick}
        style={style}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing?.spacing?.sm || '8px' }}>
          {showFirstLast && this.renderFirstButton()}
          {showPrevNext && this.renderPrevButton()}

          {showPageNumbers && hasMultiplePages && this.renderPageNumbers()}

          {showPrevNext && this.renderNextButton()}
          {showFirstLast && this.renderLastButton()}

          {pagination.showTotal && this.renderTotal()}

          {pagination.showQuickJumper && this.renderQuickJumper()}
          {pagination.showSizeChanger && this.renderSizeChanger()}
        </div>
      </div>
    );
  }
}

export default Pagination;
