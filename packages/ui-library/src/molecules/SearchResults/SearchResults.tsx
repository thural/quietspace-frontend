import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  ISearchResultsProps,
  ISearchResultsState,
  SearchResultsResult,
  SearchResultsSortOption,
  SearchResultsFilterOption,
  SearchResultsPagination
} from './interfaces/ISearchResults';
import {
  createSearchResultsStyles,
  createResponsiveStyles,
  createSearchResultsAnimations
} from './styles/SearchResults.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * SearchResults Component
 * 
 * Enterprise-grade search results component with atomic composition.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class SearchResults extends React.PureComponent<ISearchResultsProps, ISearchResultsState> {
  static defaultProps: Partial<ISearchResultsProps> = {
    variant: 'default',
    size: 'md',
    layout: 'list',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading search results...',
    showSearchInfo: true,
    showSortOptions: true,
    showFilterOptions: true,
    showPagination: true,
    showLoadMore: false,
    emptyMessage: 'No results found',
    maxResults: 50,
    resultsPerPage: 10,
    ariaLive: 'polite'
  };

  private searchResultsRef = React.createRef<any>();

  constructor(props: ISearchResultsProps) {
    super(props);

    this.state = {
      isMounted: false,
      results: props.results || props.defaultValue || [],
      loading: false,
      currentSort: props.sortOptions?.find(option => option.active),
      currentFilters: props.filterOptions?.filter(option => option.active) || [],
      currentPage: props.pagination?.currentPage || 1,
      hoveredResult: undefined,
      selectedResults: []
    };
  }

  /**
   * Component did mount - set up search results
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ISearchResultsProps): void {
    const { results, sortOptions, filterOptions, pagination } = this.props;
    const { results: stateResults } = this.state;

    if (prevProps.results !== results) {
      this.setState({ results: results || [] });
    }

    if (prevProps.sortOptions !== sortOptions) {
      this.setState({
        currentSort: sortOptions?.find(option => option.active)
      });
    }

    if (prevProps.filterOptions !== filterOptions) {
      this.setState({
        currentFilters: filterOptions?.filter(option => option.active) || []
      });
    }

    if (prevProps.pagination !== pagination) {
      this.setState({
        currentPage: pagination?.currentPage || 1
      });
    }
  }

  /**
   * Component will unmount - clean up search results
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Handle result click
   */
  private handleResultClick = (result: SearchResultsResult): void => {
    const { disabled, readonly, onResultClick } = this.props;

    if (disabled || readonly) return;

    onResultClick?.(result);
  };

  /**
   * Handle result hover
   */
  private handleResultHover = (result: SearchResultsResult): void => {
    const { disabled, readonly, onResultHover } = this.props;

    if (disabled || readonly) return;

    this.setState({ hoveredResult: result });
    onResultHover?.(result);
  };

  /**
   * Handle result leave
   */
  private handleResultLeave = (): void => {
    this.setState({ hoveredResult: undefined });
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (sortOption: SearchResultsSortOption): void => {
    const { disabled, readonly, onSortChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentSort: sortOption });
    onSortChange?.(sortOption);
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (filterOptions: SearchResultsFilterOption[]): void => {
    const { disabled, readonly, onFilterChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentFilters: filterOptions });
    onFilterChange?.(filterOptions);
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    const { disabled, readonly, onPageChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentPage: page });
    onPageChange?.(page);
  };

  /**
   * Handle load more
   */
  private handleLoadMore = (): void => {
    const { disabled, readonly, onLoadMore } = this.props;

    if (disabled || readonly) return;

    onLoadMore?.();
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({ selectedResults: [] });
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else if (minutes > 0) {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  /**
   * Get result icon based on type
   */
  private getResultIcon = (type: SearchResultsResult['type']): ReactNode => {
    const iconMap = {
      user: '👤',
      post: '📝',
      page: '📄',
      file: '📁',
      document: '📋',
      product: '🛍️',
      article: '📰',
      video: '🎥',
      audio: '🎵'
    };

    return iconMap[type || 'page'] || '📄';
  };

  /**
   * Render search result item
   */
  private renderSearchResultItem = (result: SearchResultsResult, index: number): ReactNode => {
    const { resultRender, theme } = this.props;
    const { hoveredResult, selectedResults } = this.state;

    if (resultRender) {
      return resultRender(result, index);
    }

    const isHovered = hoveredResult?.id === result.id;
    const isSelected = selectedResults.some(r => r.id === result.id);

    return (
      <Container
        key={result.id}
        variant="default"
        className={`search-results-item ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''} ${result.highlighted ? 'highlighted' : ''}`}
        onClick={() => this.handleResultClick(result)}
        onMouseEnter={() => this.handleResultHover(result)}
        onMouseLeave={this.handleResultLeave}
        role="option"
        aria-selected={isSelected}
        data-testid={`search-result-${index}`}
      >
        <Container variant="default" className="search-results-item-header">
          <Text variant="h3" className="search-results-item-title">
            {result.title}
          </Text>

          {result.type && (
            <Container variant="default" className="search-results-item-type">
              <Text variant="caption" className="search-results-item-icon">
                {this.getResultIcon(result.type)}
              </Text>
              <Text variant="caption">
                {result.type}
              </Text>
            </Container>
          )}
        </Container>

        <Container variant="default" className="search-results-item-content">
          {result.imageUrl && (
            <Image
              theme={theme}
              src={result.imageUrl}
              alt={result.title}
              fit="cover"
              className="search-results-item-image"
            />
          )}

          {result.description && (
            <Text variant="body2" className="search-results-item-description">
              {result.description}
            </Text>
          )}
        </Container>

        <Container variant="default" className="search-results-item-footer">
          <Container variant="default" className="search-results-item-meta">
            {result.category && (
              <Text variant="caption" className="search-results-item-category">
                {result.category}
              </Text>
            )}

            {result.score !== undefined && (
              <Text variant="caption" className="search-results-item-score">
                ⭐ {result.score}
              </Text>
            )}
          </Container>

          {result.timestamp && (
            <Text variant="caption" className="search-results-item-timestamp">
              {this.formatTimestamp(result.timestamp)}
            </Text>
          )}
        </Container>
      </Container>
    );
  };

  /**
   * Render search info
   */
  private renderSearchInfo = (): ReactNode => {
    const { searchQuery, searchTime } = this.props;
    const { results } = this.state;

    return (
      <div className="search-results-info">
        <span className="search-results-count">
          {results.length} result{results.length !== 1 ? 's' : ''}
        </span>

        {searchQuery && (
          <span>
            for "{searchQuery}"
          </span>
        )}

        {searchTime && (
          <span className="search-results-time">
            ({searchTime}ms)
          </span>
        )}
      </div>
    );
  };

  /**
   * Render sort options
   */
  private renderSortOptions = (): ReactNode => {
    const { sortOptions, sortOptionsRender } = this.props;
    const { currentSort } = this.state;

    if (!sortOptions || sortOptions.length === 0) return null;

    if (sortOptionsRender) {
      return sortOptionsRender(sortOptions);
    }

    return (
      <Container variant="default" className="search-results-sort">
        {sortOptions.map(option => (
          <Button
            key={option.id}
            variant={currentSort?.id === option.id ? 'primary' : 'ghost'}
            size="sm"
            theme={this.props.theme}
            onClick={() => this.handleSortChange(option)}
          >
            <Text variant="body2">{option.label}</Text>
          </Button>
        ))}
      </Container>
    );
  };

  /**
   * Render filter options
   */
  private renderFilterOptions = (): ReactNode => {
    const { filterOptions, filterOptionsRender } = this.props;
    const { currentFilters } = this.state;

    if (!filterOptions || filterOptions.length === 0) return null;

    if (filterOptionsRender) {
      return filterOptionsRender(filterOptions);
    }

    return (
      <Container variant="default" className="search-results-filters">
        {filterOptions.map(filter => (
          <Container variant="default" key={filter.id} className="search-results-filter">
            <input
              type="checkbox"
              checked={currentFilters.some(f => f.id === filter.id)}
              onChange={(e) => {
                const newFilters = e.target.checked
                  ? [...currentFilters, filter]
                  : currentFilters.filter(f => f.id !== filter.id);
                this.handleFilterChange(newFilters);
              }}
            />
            <Text variant="body2">{filter.label}</Text>
          </Container>
        ))}
      </Container>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { pagination, paginationRender } = this.props;
    const { currentPage } = this.state;

    if (!pagination || !(pagination as any).showPagination) return null;

    if (paginationRender) {
      return paginationRender(pagination);
    }

    return (
      <Container variant="default" className="search-results-pagination">
        <Button
          variant="ghost"
          size="sm"
          theme={this.props.theme}
          disabled={!pagination.hasPreviousPage}
          onClick={() => this.handlePageChange(currentPage - 1)}
        >
          <Text variant="body2">← Previous</Text>
        </Button>

        <Text variant="body2" className="search-results-pagination-info">
          Page {currentPage} of {pagination.totalPages}
        </Text>

        <Button
          variant="ghost"
          size="sm"
          theme={this.props.theme}
          disabled={!pagination.hasNextPage}
          onClick={() => this.handlePageChange(currentPage + 1)}
        >
          <Text variant="body2">Next →</Text>
        </Button>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="search-results-loading">
        <Container variant="default" className="search-results-spinner">
          <Text variant="body1">⏳</Text>
        </Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h3" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 SearchResults Error
        </Text>

        <Text variant="body1" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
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
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'list',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showSearchInfo = true,
      showSortOptions = true,
      showFilterOptions = true,
      showPagination = true,
      showLoadMore = false,
      emptyMessage,
      errorMessage,
      maxResults,
      resultsPerPage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, results } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const displayResults = maxResults ? results.slice(0, maxResults) : results;

    const searchResultsStyles = createSearchResultsStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasResults: displayResults.length > 0,
      hasSortOptions: showSortOptions,
      hasFilterOptions: showFilterOptions,
      hasPagination: showPagination
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createSearchResultsAnimations();

    return (
      <div
        className={css`${searchResultsStyles} ${responsiveStyles} ${animations}`}
        ref={this.searchResultsRef}
        role="region"
        aria-label={ariaLabel || 'Search Results'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {(showSearchInfo || showSortOptions || showFilterOptions) && (
          <Container variant="default" className="search-results-header">
            {showSearchInfo && this.renderSearchInfo()}

            <Container variant="default" className="search-results-actions">
              {showSortOptions && this.renderSortOptions()}
              {showFilterOptions && this.renderFilterOptions()}
            </Container>
          </Container>
        )}

        <Container variant="default" className="search-results-content">
          {displayResults.length > 0 ? (
            displayResults.map((result, index) => this.renderSearchResultItem(result, index))
          ) : (
            <Container variant="default" className="search-results-empty">
              <Container variant="default" className="search-results-empty-icon">
                <Text variant="body1">🔍</Text>
              </Container>
              <Container variant="default" className="search-results-empty-text">
                <Text variant="body2">{emptyMessage}</Text>
              </Container>
            </Container>
          )}
        </Container>

        {(showPagination || showLoadMore) && (
          <Container variant="default" className="search-results-footer">
            {showPagination && this.renderPagination()}

            {showLoadMore && (
              <Button
                variant="primary"
                size="sm"
                theme={theme}
                className="search-results-load-more"
                onClick={this.handleLoadMore}
                disabled={disabled || readonly}
              >
                <Text variant="body2">Load More</Text>
              </Button>
            )}
          </Container>
        )}
      </div>
    );
  }
}

export default SearchResults;
