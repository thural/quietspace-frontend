
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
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
 * Pagination Component - Pure Presentational Implementation
 * 
 * Pure presentational component that renders pagination content.
 * This component only handles UI rendering based on props passed from container.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 * 
 * @param {IPaginationProps} props - Component props
 * @param {IPaginationConfig} props.pagination - Pagination configuration
 * @param {ThemeTokens} props.theme - Theme tokens for styling
 * @param {number} props.totalPages - Total number of pages (from container)
 * @param {Function} props.onPageChange - Page change handler (from container)
 * @param {Function} props.onPageSizeChange - Page size change handler (from container)
 * @returns {JSX.Element} - Pagination component
 */
class Pagination extends PureComponent<IPaginationProps & {
  theme: ThemeTokens;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}> {
  static displayName = 'Pagination';

  /**
   * Creates a new Pagination instance.
   * 
   * @param {IPaginationProps & { theme: ThemeTokens; totalPages: number; onPageChange: Function; onPageSizeChange: Function }} props - Component props
   */
  constructor(props: IPaginationProps & {
    theme: ThemeTokens;
    totalPages: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
  }) {
    super(props);
  }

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
   * Main render method - pure presentational rendering
   * 
   * @returns {ReactNode} Rendered component
   */
  override render(): ReactNode {
    const {
      pagination,
      size = 'medium',
      disabled = false,
      showPageNumbers = true,
      maxPageNumbers = 5,
      className,
      testId,
      id,
      onClick,
      style,
      theme,
      totalPages,
      onPageChange,
      onPageSizeChange
    } = this.props;

    if (!theme) {
      throw new Error('Pagination component requires a theme prop');
    }

    const containerStyles = paginationContainerStyles(theme);
    const responsiveStyles = paginationResponsiveStyles(theme);
    const currentPage = pagination.current;

    return (
      <div
        className={`${containerStyles} ${responsiveStyles} ${className || ''}`}
        data-testid={testId || 'pagination'}
        id={id?.toString()}
        onClick={onClick}
        style={style}
        role="navigation"
        aria-label="Pagination navigation"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing?.sm || '8px' }}>
          {/* First/Last buttons */}
          {pagination.showFirstLast && (
            <>
              {this.renderFirstButton(theme, size, disabled, currentPage, totalPages, onPageChange)}
              {this.renderLastButton(theme, size, disabled, currentPage, totalPages, onPageChange)}
            </>
          )}

          {/* Prev/Next buttons */}
          {pagination.showPrevNext && (
            <>
              {this.renderPrevButton(theme, size, disabled, currentPage, onPageChange)}
              {this.renderNextButton(theme, size, disabled, currentPage, totalPages, onPageChange)}
            </>
          )}

          {/* Page numbers */}
          {showPageNumbers && totalPages > 1 && this.renderPageNumbers(theme, size, disabled, maxPageNumbers, currentPage, totalPages, onPageChange)}

          {/* Total items */}
          {pagination.showTotal && this.renderTotal(theme)}

          {/* Quick jumper */}
          {pagination.showQuickJumper && this.renderQuickJumper(theme, totalPages, currentPage, onPageChange)}

          {/* Size changer */}
          {pagination.showSizeChanger && this.renderSizeChanger(theme, pagination.pageSize, onPageSizeChange)}
        </div>
      </div>
    );
  }

  /**
   * Render first button
   */
  private renderFirstButton = (
    theme: ThemeTokens,
    size: string,
    disabled: boolean,
    currentPage: number,
    totalPages: number,
    onPageChange: (page: number) => void
  ): ReactNode => {
    const isFirst = currentPage === 1;
    const buttonStyles = paginationButtonStyles(theme, size as 'small' | 'medium' | 'large', isFirst || disabled, false);

    return (
      <button
        className={buttonStyles}
        disabled={isFirst || disabled}
        onClick={() => onPageChange(1)}
        aria-label="First page"
        title="Go to first page"
        type="button"
      >
        <span className={paginationIconStyles(theme, size as 'xs' | 'sm' | 'md' | 'lg')}>«</span>
      </button>
    );
  };

  /**
   * Render last button
   */
  private renderLastButton = (
    theme: ThemeTokens,
    size: string,
    disabled: boolean,
    currentPage: number,
    totalPages: number,
    onPageChange: (page: number) => void
  ): ReactNode => {
    const isLast = currentPage === totalPages;
    const buttonStyles = paginationButtonStyles(theme, size as any, isLast || disabled, false);

    return (
      <button
        className={buttonStyles}
        disabled={isLast || disabled}
        onClick={() => onPageChange(totalPages)}
        aria-label="Last page"
        title="Go to last page"
        type="button"
      >
        <span className={paginationIconStyles(theme, size as 'xs' | 'sm' | 'md' | 'lg')}>»</span>
      </button>
    );
  };

  /**
   * Render prev button
   */
  private renderPrevButton = (
    theme: ThemeTokens,
    size: string,
    disabled: boolean,
    currentPage: number,
    onPageChange: (page: number) => void
  ): ReactNode => {
    const isFirst = currentPage === 1;
    const buttonStyles = paginationButtonStyles(theme, size as 'small' | 'medium' | 'large', isFirst || disabled, false);

    return (
      <button
        className={buttonStyles}
        disabled={isFirst || disabled}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        title="Go to previous page"
        type="button"
      >
        <span className={paginationIconStyles(theme, size as 'small' | 'medium' | 'large')}>‹</span>
      </button>
    );
  };

  /**
   * Render next button
   */
  private renderNextButton = (
    theme: ThemeTokens,
    size: string,
    disabled: boolean,
    currentPage: number,
    totalPages: number,
    onPageChange: (page: number) => void
  ): ReactNode => {
    const isLast = currentPage === totalPages;
    const buttonStyles = paginationButtonStyles(theme, size as any, isLast || disabled, false);

    return (
      <button
        className={buttonStyles}
        disabled={isLast || disabled}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        title="Go to next page"
        type="button"
      >
        <span className={paginationIconStyles(theme, size as any)}>›</span>
      </button>
    );
  };

  /**
   * Render page numbers
   */
  private renderPageNumbers = (
    theme: ThemeTokens,
    size: string,
    disabled: boolean,
    maxPageNumbers: number,
    currentPage: number,
    totalPages: number,
    onPageChange: (page: number) => void
  ): ReactNode => {
    // Calculate page range
    let startPage = Math.max(1, currentPage - Math.floor(maxPageNumbers / 2));
    let endPage = Math.min(totalPages, startPage + maxPageNumbers - 1);

    if (endPage - startPage + 1 < maxPageNumbers) {
      startPage = Math.max(1, endPage - maxPageNumbers + 1);
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      const isActive = i === currentPage;
      const numberStyles = paginationNumberStyles(theme, size as any, isActive, disabled);

      pages.push(
        <button
          key={i}
          className={numberStyles}
          onClick={() => onPageChange(i)}
          aria-current={isActive ? 'page' : undefined}
          aria-label={`Go to page ${i}`}
          type="button"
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
  private renderTotal = (theme: ThemeTokens): ReactNode => {
    const { pagination } = this.props;
    const range = this.getPageRange();
    const totalStyles = paginationTotalStyles(theme);

    return (
      <span className={totalStyles}>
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
  private renderQuickJumper = (
    theme: ThemeTokens,
    totalPages: number,
    currentPage: number,
    onPageChange: (page: number) => void
  ): ReactNode => {
    const jumperStyles = paginationJumperStyles(theme);
    const inputStyles = paginationJumperInputStyles(theme);

    return (
      <div className={jumperStyles}>
        <span>Go to</span>
        <input
          type="number"
          min={1}
          max={totalPages}
          defaultValue={currentPage}
          onChange={(e) => {
            const page = parseInt(e.target.value);
            if (page >= 1 && page <= totalPages) {
              onPageChange(page);
            }
          }}
          className={inputStyles}
          aria-label="Page number"
        />
      </div>
    );
  };

  /**
   * Render size changer
   */
  private renderSizeChanger = (
    theme: ThemeTokens,
    currentPageSize: number,
    onPageSizeChange: (pageSize: number) => void
  ): ReactNode => {
    const { pagination } = this.props;
    const { pageSizeOptions = [10, 20, 50, 100] } = pagination;
    const sizerStyles = paginationSizerStyles(theme);
    const selectStyles = paginationSizerSelectStyles(theme);

    return (
      <div className={sizerStyles}>
        <select
          value={currentPageSize}
          onChange={(e) => {
            const newPageSize = parseInt(e.target.value);
            onPageSizeChange(newPageSize);
          }}
          className={selectStyles}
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
}

export default Pagination;
