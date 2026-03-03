/**
 * SearchResults Organism - Search display with DataTable molecule
 * 
 * Provides comprehensive search results display with filtering, sorting,
 * and pagination. Built using DataTable molecule and atomic components
 * for enterprise-grade consistency.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import Text from '../../../atoms/Text';
import Button from '../../../atoms/Button';
import { DataTable } from '../../../molecules/data/DataTable';
import type { ITableColumnConfig, ITableRowData } from '../../../molecules/data/DataTable/interfaces';

/**
 * Search result item interface
 */
export interface ISearchResultItem {
  /** Item unique identifier */
  id: string;

  /** Item title */
  title: string;

  /** Item description */
  description?: string;

  /** Item category */
  category?: string;

  /** Item relevance score */
  relevance?: number;

  /** Item date */
  date?: string;

  /** Item author */
  author?: string;

  /** Item status */
  status?: 'active' | 'inactive' | 'pending';

  /** Item click handler */
  onClick?: () => void;
}

/**
 * Search filter configuration
 */
export interface ISearchFilter {
  /** Filter unique identifier */
  id: string;

  /** Filter label */
  label: string;

  /** Filter value */
  value: string;

  /** Filter options */
  options?: { label: string; value: string }[];

  /** Filter change handler */
  onChange?: (value: string) => void;
}

/**
 * SearchResults props interface
 */
export interface ISearchResultsProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Search results items */
  results: ISearchResultItem[];

  /** Search query */
  query?: string;

  /** Total results count */
  totalCount?: number;

  /** Current page */
  currentPage?: number;

  /** Results per page */
  pageSize?: number;

  /** Loading state */
  loading?: boolean;

  /** Available filters */
  filters?: ISearchFilter[];

  /** Sortable columns */
  sortable?: boolean;

  /** Component size */
  size?: ComponentSize;

  /** Empty state message */
  emptyMessage?: string;

  /** Result click handler */
  onResultClick?: (item: ISearchResultItem) => void;

  /** Page change handler */
  onPageChange?: (page: number) => void;

  /** Sort change handler */
  onSort?: (column: string, direction: 'asc' | 'desc') => void;
}

/**
 * SearchResults Organism Component
 * 
 * Enterprise-grade search results display with molecular composition
 * and comprehensive interaction patterns.
 */
export class SearchResults extends PureComponent<ISearchResultsProps> {
  static displayName = 'SearchResults';

  static defaultProps: Partial<ISearchResultsProps> = {
    query: '',
    currentPage: 1,
    pageSize: 10,
    loading: false,
    sortable: true,
    size: 'md',
    emptyMessage: 'No results found'
  };

  /**
   * Convert search results to table rows
   */
  private convertToTableRows = (): ITableRowData[] => {
    const { results, onResultClick } = this.props;

    return results.map(item => ({
      id: item.id,
      data: {
        title: item.title,
        description: item.description,
        category: item.category,
        relevance: item.relevance,
        date: item.date,
        author: item.author,
        status: item.status
      },
      onClick: () => onResultClick?.(item)
    }));
  };

  /**
   * Get table columns configuration
   */
  private getTableColumns = (): ITableColumnConfig[] => {
    const { sortable } = this.props;

    return [
      {
        id: 'title',
        header: 'Title',
        sortable: sortable,
        align: 'left',
        render: (value: string, row: any) => (
          <Container variant="default" style={{ maxWidth: '300px' }}>
            <Text variant="body1" style={{ fontWeight: 'bold', color: 'inherit' }}>
              {value}
            </Text>
            {row.description && (
              <Text variant="body2" style={{ color: 'inherit', marginTop: '4px' }}>
                {row.description}
              </Text>
            )}
          </Container>
        )
      },
      {
        id: 'category',
        header: 'Category',
        sortable: sortable,
        align: 'center',
        width: '120px'
      },
      {
        id: 'author',
        header: 'Author',
        sortable: sortable,
        align: 'left',
        width: '150px'
      },
      {
        id: 'date',
        header: 'Date',
        sortable: sortable,
        align: 'center',
        width: '120px'
      },
      {
        id: 'relevance',
        header: 'Relevance',
        sortable: sortable,
        align: 'center',
        width: '100px',
        render: (value: number) => (
          <Text variant="body2" style={{ color: 'inherit' }}>
            {value ? `${Math.round(value * 100)}%` : 'N/A'}
          </Text>
        )
      },
      {
        id: 'status',
        header: 'Status',
        sortable: sortable,
        align: 'center',
        width: '100px',
        render: (value: string) => (
          <Container
            variant="default"
            style={{
              padding: '4px 8px',
              borderRadius: '12px',
              backgroundColor: value === 'active' ? '#10b981' : value === 'inactive' ? '#ef4444' : '#f59e0b',
              color: '#ffffff',
              fontSize: '12px',
              textAlign: 'center',
              width: 'fit-content'
            }}
          >
            <Text variant="caption" style={{ color: 'inherit', textTransform: 'uppercase' }}>
              {value}
            </Text>
          </Container>
        )
      }
    ];
  };

  /**
   * Render search header
   */
  private renderSearchHeader = (): ReactNode => {
    const { query, totalCount, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{ marginBottom: currentTheme.spacing.lg }}>
        <Container variant="default" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Container variant="default">
            {query && (
              <Text variant="h4" style={{ color: currentTheme.colors.text.primary }}>
                Results for "{query}"
              </Text>
            )}
            <Text variant="body2" style={{ color: currentTheme.colors.text.secondary, marginTop: '4px' }}>
              {totalCount !== undefined ? `${totalCount} results found` : 'Search results'}
            </Text>
          </Container>
          {this.renderFilters()}
        </Container>
      </Container>
    );
  };

  /**
   * Render filters
   */
  private renderFilters = (): ReactNode => {
    const { filters, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    if (!filters || filters.length === 0) {
      return null;
    }

    return (
      <Container variant="default" style={{ display: 'flex', gap: currentTheme.spacing.md }}>
        {filters.map(filter => (
          <Container key={filter.id} variant="default">
            <Text variant="body2" style={{ color: currentTheme.colors.text.secondary, marginRight: currentTheme.spacing.sm }}>
              {filter.label}:
            </Text>
            <select
              value={filter.value}
              onChange={(e) => filter.onChange?.(e.target.value)}
              style={{
                padding: '4px 8px',
                border: `1px solid ${currentTheme.colors.neutral[300]}`,
                borderRadius: currentTheme.radius.sm,
                backgroundColor: currentTheme.colors.neutral.white
              }}
            >
              {filter.options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Container>
        ))}
      </Container>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { currentPage = 1, pageSize = 10, totalCount, onPageChange, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    if (!totalCount || totalCount <= pageSize) {
      return null;
    }

    const totalPages = Math.ceil(totalCount / pageSize);
    const hasNextPage = currentPage < totalPages;
    const hasPrevPage = currentPage > 1;

    return (
      <Container variant="default" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: currentTheme.spacing.lg,
        padding: currentTheme.spacing.md,
        border: `1px solid ${currentTheme.colors.neutral[200]}`,
        borderRadius: currentTheme.radius.md
      }}>
        <Text variant="body2" style={{ color: currentTheme.colors.text.secondary }}>
          Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, totalCount)} of {totalCount} results
        </Text>

        <Container variant="default" style={{ display: 'flex', gap: currentTheme.spacing.sm }}>
          <Button
            variant="secondary"
            size="sm"
            disabled={!hasPrevPage}
            onClick={() => onPageChange?.(currentPage - 1)}
            theme={theme}
          >
            Previous
          </Button>

          <Text variant="body2" style={{ color: currentTheme.colors.text.primary, padding: '0 8px' }}>
            Page {currentPage} of {totalPages}
          </Text>

          <Button
            variant="secondary"
            size="sm"
            disabled={!hasNextPage}
            onClick={() => onPageChange?.(currentPage + 1)}
            theme={theme}
          >
            Next
          </Button>
        </Container>
      </Container>
    );
  };

  /**
   * Render SearchResults organism
   */
  public render(): ReactNode {
    const {
      results,
      loading,
      emptyMessage = 'No results found',
      sortable = true,
      size = 'md',
      className = '',
      testId,
      theme,
      onSort
    } = this.props;

    const tableRows = this.convertToTableRows();
    const tableColumns = this.getTableColumns();

    return (
      <Container variant="default" className={cx('search-results', className)} testId={testId} theme={theme}>
        {this.renderSearchHeader()}

        <DataTable
          columns={tableColumns}
          rows={tableRows}
          size={size}
          sortable={sortable}
          bordered={true}
          striped={true}
          hoverable={true}
          loading={loading}
          emptyMessage={emptyMessage}
          onSort={onSort}
          theme={theme}
        />

        {this.renderPagination()}
      </Container>
    );
  }
}

export default SearchResults;
