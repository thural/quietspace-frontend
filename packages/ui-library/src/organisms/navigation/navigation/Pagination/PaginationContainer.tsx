import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IPaginationProps, IPaginationConfig } from './interfaces';
import Pagination from './Pagination';

/**
 * Pagination Service - Handles pagination state management and validation
 * 
 * Enterprise service class that encapsulates pagination logic
 * following SOLID principles with proper separation of concerns.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
class PaginationService {
  /**
   * Calculate total pages from pagination config
   * 
   * @param {IPaginationConfig} pagination - Pagination configuration
   * @returns {number} Total number of pages
   * @throws {Error} When pagination is invalid
   */
  public calculateTotalPages(pagination: IPaginationConfig): number {
    try {
      if (!pagination || pagination.total <= 0 || pagination.pageSize <= 0) {
        return 0;
      }
      return Math.ceil(pagination.total / pagination.pageSize);
    } catch (error) {
      this.handleError(error as Error);
      return 0;
    }
  }

  /**
   * Validate page number against bounds
   * 
   * @param {number} page - Page number to validate
   * @param {number} totalPages - Total number of pages
   * @returns {boolean} True if page is valid
   */
  public isValidPage(page: number, totalPages: number): boolean {
    return page >= 1 && page <= totalPages && Number.isInteger(page);
  }

  /**
   * Get page range for display
   * 
   * @param {IPaginationConfig} pagination - Pagination configuration
   * @returns {[number, number]} Start and end item range
   */
  public getPageRange(pagination: IPaginationConfig): [number, number] {
    const currentPage = pagination.current;
    return [
      (currentPage - 1) * pagination.pageSize + 1,
      Math.min(currentPage * pagination.pageSize, pagination.total)
    ];
  }

  /**
   * Get visible page numbers for pagination display
   * 
   * @param {IPaginationConfig} pagination - Pagination configuration
   * @param {number} maxPageNumbers - Maximum page numbers to show
   * @returns {number[]} Array of visible page numbers
   */
  public getVisiblePageNumbers(pagination: IPaginationConfig, maxPageNumbers: number = 5): number[] {
    const totalPages = this.calculateTotalPages(pagination);
    const currentPage = pagination.current;

    if (totalPages <= maxPageNumbers) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const halfMax = Math.floor(maxPageNumbers / 2);
    let start = Math.max(1, currentPage - halfMax);
    let end = Math.min(totalPages, start + maxPageNumbers - 1);

    if (end - start + 1 < maxPageNumbers) {
      start = Math.max(1, end - maxPageNumbers + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  /**
   * Handle page change with validation and callbacks
   * 
   * @param {number} newPage - New page number
   * @param {IPaginationConfig} pagination - Current pagination config
   * @param {(page: number, pageSize: number) => void} onChange - Change callback
   * @returns {void}
   */
  public handlePageChange(
    newPage: number,
    pagination: IPaginationConfig,
    onChange: (page: number, pageSize: number) => void
  ): void {
    try {
      const totalPages = this.calculateTotalPages(pagination);

      if (!this.isValidPage(newPage, totalPages)) {
        return;
      }

      if (newPage === pagination.current) {
        return;
      }

      onChange(newPage, pagination.pageSize);
    } catch (error) {
      this.handleError(error as Error);
    }
  }

  /**
   * Handle page size change with validation
   * 
   * @param {number} newPageSize - New page size
   * @param {IPaginationConfig} pagination - Current pagination config
   * @param {(page: number, pageSize: number) => void} onChange - Change callback
   * @returns {void}
   */
  public handlePageSizeChange(
    newPageSize: number,
    pagination: IPaginationConfig,
    onChange: (page: number, pageSize: number) => void
  ): void {
    try {
      if (newPageSize <= 0 || !Number.isInteger(newPageSize)) {
        return;
      }

      const totalPages = Math.ceil(pagination.total / newPageSize);
      const newPage = Math.min(pagination.current, totalPages);

      onChange(newPage, newPageSize);
    } catch (error) {
      this.handleError(error as Error);
    }
  }

  /**
   * Validate pagination configuration with comprehensive error checking
   * 
   * @param {IPaginationConfig} pagination - Pagination configuration
   * @throws {Error} When validation fails
   */
  public validatePagination(pagination: IPaginationConfig): void {
    if (!pagination) {
      throw new Error('Pagination: pagination config is required');
    }

    if (pagination.total <= 0) {
      throw new Error('Pagination: total must be greater than 0');
    }

    if (pagination.pageSize <= 0) {
      throw new Error('Pagination: pageSize must be greater than 0');
    }

    if (pagination.current < 1) {
      throw new Error('Pagination: current page must be at least 1');
    }

    const totalPages = this.calculateTotalPages(pagination);
    if (pagination.current > totalPages && totalPages > 0) {
      throw new Error(`Pagination: current page ${pagination.current} exceeds total pages ${totalPages}`);
    }
  }

  /**
   * Handle errors with enterprise logging and user feedback
   * 
   * @param {Error} error - The error to handle
   * @returns {void}
   */
  public handleError(error: Error): void {
    console.error('Pagination error:', error);
    // Additional error reporting could be added here
  }

  /**
   * Check if navigation buttons should be disabled
   * 
   * @param {IPaginationConfig} pagination - Pagination configuration
   * @returns {object} Disabled state for each button
   */
  public getNavigationState(pagination: IPaginationConfig) {
    const totalPages = this.calculateTotalPages(pagination);
    const currentPage = pagination.current;

    return {
      isFirst: currentPage === 1,
      isLast: currentPage === totalPages || totalPages === 0,
      hasMultiple: totalPages > 1,
      canGoPrev: currentPage > 1,
      canGoNext: currentPage < totalPages
    };
  }
}

/**
 * Pagination Container Component
 * 
 * Container component that manages all business logic for pagination,
 * including state management, validation, and user interactions.
 * Follows enterprise PureComponent pattern with comprehensive error handling.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 * @since 2024-01-01
 */
export class PaginationContainer extends PureComponent<IPaginationProps & { theme: ThemeTokens }, {}> {
  static displayName = 'PaginationContainer';

  static defaultProps: Partial<IPaginationProps> = {
    size: 'medium',
    showPageNumbers: true,
    maxPageNumbers: 5,
    disabled: false,
  };

  private readonly paginationService: PaginationService;

  /**
   * Creates a new PaginationContainer instance.
   * 
   * @param {IPaginationProps & { theme: ThemeTokens }} props - Component props
   * @throws {Error} When required dependencies are missing
   */
  constructor(props: IPaginationProps & { theme: ThemeTokens }) {
    super(props);

    if (!props.theme) {
      throw new Error('PaginationContainer requires a theme prop');
    }

    this.paginationService = new PaginationService();

    try {
      this.paginationService.validatePagination(props.pagination);
    } catch (error) {
      console.error('Pagination validation error:', error);
    }
  }

  /**
   * Component did update - handle pagination changes
   */
  componentDidUpdate(prevProps: IPaginationProps & { theme: ThemeTokens }): void {
    const { pagination } = this.props;
    const { pagination: prevPagination } = prevProps;

    // Re-validate when pagination changes
    if (pagination !== prevPagination) {
      try {
        this.paginationService.validatePagination(pagination);
      } catch (error) {
        console.error('Pagination validation error:', error);
      }
    }
  }

  /**
   * Handle page change from pure component
   */
  private handlePageChange = (page: number): void => {
    const { pagination, onChange } = this.props;
    this.paginationService.handlePageChange(page, pagination, onChange || (() => { }));
  };

  /**
   * Handle page size change from pure component
   */
  private handlePageSizeChange = (pageSize: number): void => {
    const { pagination, onChange } = this.props;
    this.paginationService.handlePageSizeChange(pageSize, pagination, onChange || (() => { }));
  };

  /**
   * Get total pages
   */
  private calculateTotalPages = (): number => {
    return this.paginationService.calculateTotalPages(this.props.pagination);
  };

  /**
   * Get navigation state
   */
  private getNavigationState = () => {
    return this.paginationService.getNavigationState(this.props.pagination);
  };

  /**
   * Main render method
   */
  render(): ReactNode {
    const { theme, children, ...restProps } = this.props;

    if (!theme) {
      throw new Error('PaginationContainer requires a theme prop');
    }

    const totalPages = this.calculateTotalPages();
    const navigationState = this.getNavigationState();

    return (
      <Pagination
        {...restProps}
        theme={theme}
        totalPages={totalPages}
        onPageChange={this.handlePageChange}
        onPageSizeChange={this.handlePageSizeChange}
      >
        {children}
      </Pagination>
    );
  }

  /**
   * Public API methods for external control
   */

  /**
   * Get current page
   */
  public getCurrentPage = (): number => {
    return this.props.pagination.current;
  };

  /**
   * Get total pages
   */
  public getTotalPages = (): number => {
    return this.paginationService.calculateTotalPages(this.props.pagination);
  };

  /**
   * Go to specific page
   */
  public goToPage = (page: number): void => {
    this.handlePageChange(page);
  };

  /**
   * Go to next page
   */
  public nextPage = (): void => {
    const { pagination } = this.props;
    const navigationState = this.getNavigationState();
    if (navigationState.canGoNext) {
      this.handlePageChange(pagination.current + 1);
    }
  };

  /**
   * Go to previous page
   */
  public prevPage = (): void => {
    const { pagination } = this.props;
    const navigationState = this.getNavigationState();
    if (navigationState.canGoPrev) {
      this.handlePageChange(pagination.current - 1);
    }
  };

  /**
   * Go to first page
   */
  public firstPage = (): void => {
    this.handlePageChange(1);
  };

  /**
   * Go to last page
   */
  public lastPage = (): void => {
    const totalPages = this.calculateTotalPages();
    if (totalPages > 0) {
      this.handlePageChange(totalPages);
    }
  };

  /**
   * Set page size
   */
  public setPageSize = (pageSize: number): void => {
    this.handlePageSizeChange(pageSize);
  };

  /**
   * Check if can navigate
   */
  public canNavigate = () => {
    return this.getNavigationState();
  };
}

export default PaginationContainer;
