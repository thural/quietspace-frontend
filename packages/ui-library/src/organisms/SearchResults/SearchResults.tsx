/** @jsx jsx */
import {PureComponent, ReactNode} from 'react';
import {css} from '@emotion/css';
import type {ISearchResultsProps, ISearchResultsState} from './interfaces/ISearchResults';
import {
  createPaginationStyles,
  createResponsiveStyles,
  createResultItemStyles,
  createSearchResultsStyles
} from './styles/SearchResults.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';
import LoadingState from '../../molecules/LoadingState/LoadingState';

// Import molecules for molecular composition

/**
 * SearchResults Organism Component
 *
 * Enterprise-grade search results component with atomic composition.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 *
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class SearchResults extends PureComponent<ISearchResultsProps, ISearchResultsState> {
  constructor(props: ISearchResultsProps) {
    super(props);
    this.state = {
      isLoading: false,
      currentPage: 1,
      selectedFilters: new Set(),
      sortBy: props.defaultSort || 'relevance'
    };
  }

  /**
   * Handle filter change
   */
  private handleFilterChange = (filterId: string): void => {
    this.setState(prevState => {
      const newFilters = new Set(prevState.selectedFilters);

      if (newFilters.has(filterId)) {
        newFilters.delete(filterId);
      } else {
        newFilters.add(filterId);
      }

      return {
        selectedFilters: newFilters
      };
    });

    if (this.props.onFilterChange) {
      this.props.onFilterChange(Array.from(this.state.selectedFilters));
    }
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (sortBy: string): void => {
    this.setState({ sortBy });

    if (this.props.onSortChange) {
      this.props.onSortChange(sortBy);
    }
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    this.setState({ currentPage: page });

    if (this.props.onPageChange) {
      this.props.onPageChange(page);
    }
  };

  /**
   * Handle result click
   */
  private handleResultClick = (result: any): void => {
    if (this.props.onResultClick) {
      this.props.onResultClick(result);
    }
  };

  /**
   * Get search results CSS classes
   */
  private getSearchResultsClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className } = this.props;

    const baseStyles = createSearchResultsStyles(theme, variant, size);
    const responsiveStyles = createResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${className || ''}
    `;
  };

  /**
   * Render search header
   */
  private renderSearchHeader = (): ReactNode => {
    const { theme, query, totalResults, showFilters = true, showSort = true, filters = [], sortOptions = [] } = this.props;
    const { selectedFilters, sortBy } = this.state;

    return (
      <div className={css`
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: ${theme.spacing.lg};
        flex-wrap: wrap;
        gap: ${theme.spacing.md};
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        `}>
          {query && (
            <div className={css`
              font-size: ${theme.typography.fontSize.lg};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${theme.colors.text.primary};
            `}>
              {totalResults || 0} results for "{query}"
            </div>
          )}
        </div>

        <div className={css`
          display: flex;
          gap: ${theme.spacing.sm};
          align-items: center;
        `}>
          {showFilters && (
            <Container variant="default" className={css`
              display: flex;
              gap: ${theme.spacing.xs};
            `}>
              {filters.map((filter: any) => (
                <Button
                  key={filter.id}
                  variant={selectedFilters.has(filter.id) ? "primary" : "ghost"}
                  size="sm"
                  theme={theme}
                  onClick={() => this.handleFilterChange(filter.id)}
                  className={css`
                    font-size: ${theme.typography.fontSize.sm};
                  `}
                >
                  {filter.label}
                </Button>
              ))}
            </Container>
          )}

          {showSort && (
            <Container variant="default" className={css`
              display: flex;
              gap: ${theme.spacing.xs};
            `}>
              {sortOptions.map((option: any) => (
                <Button
                  key={option.id}
                  variant={sortBy === option.id ? "primary" : "ghost"}
                  size="sm"
                  theme={theme}
                  onClick={() => this.handleSortChange(option.id)}
                  className={css`
                    font-size: ${theme.typography.fontSize.sm};
                  `}
                >
                  {option.label}
                </Button>
              ))}
            </Container>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render result item
   */
  private renderResultItem = (result: any, index: number): ReactNode => {
    const { theme, showImages = true, showDescriptions = true, showMetadata = true } = this.props;

    const itemStyles = createResultItemStyles(theme);

    return (
      <Container
        key={result.id || index}
        variant="default"
        className={css`
          ${itemStyles}
          display: flex;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.neutral[200]};
        `}
      >
        {showImages && result.imageUrl && (
          <Container variant="default" className={css`
            flex-shrink: 0;
          `}>
            <Image
              theme={theme}
              src={result.imageUrl}
              alt={result.title}
              fit="cover"
              className={css`
                width: 80px;
                height: 80px;
                border-radius: ${theme.radius.md};
              `}
            />
          </Container>
        )}

        <Container variant="default" className={css`
          flex: 1;
          min-width: 0;
        `}>
          <Text variant="h4" className={css`
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
          `}>
            {result.title}
          </Text>

          {showDescriptions && result.description && (
            <Text variant="body2" className={css`
              color: ${theme.colors.text.secondary};
              margin-bottom: ${theme.spacing.sm};
              line-height: 1.5;
            `}>
              {result.description}
            </Text>
          )}

          {showMetadata && (
            <Container variant="default" className={css`
              display: flex;
              align-items: center;
              gap: ${theme.spacing.md};
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
            `}>
              {result.author && (
                <Text variant="caption">
                  by {result.author}
                </Text>
              )}

              {result.date && (
                <Text variant="caption">
                  {new Date(result.date).toLocaleDateString()}
                </Text>
              )}

              {result.category && (
                <Text variant="caption">
                  {result.category}
                </Text>
              )}
            </Container>
          )}
        </Container>
      </Container>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { theme, totalPages = 1, showPagination = true } = this.props;
    const { currentPage } = this.state;

    if (!showPagination || totalPages <= 1) return null;

    const paginationStyles = createPaginationStyles(theme);

    return (
      <Container variant="default" className={css`
        ${paginationStyles}
        display: flex;
        justify-content: center;
        align-items: center;
        gap: ${theme.spacing.sm};
        margin-top: ${theme.spacing.xl};
      `}>
        <Button
          variant="ghost"
          size="sm"
          theme={theme}
          onClick={() => this.handlePageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className={css`
            font-size: ${theme.typography.fontSize.sm};
          `}
        >
          Previous
        </Button>

        <Container variant="default" className={css`
          display: flex;
          gap: ${theme.spacing.xs};
          align-items: center;
        `}>
        {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
          const pageNumber = index + 1;
          const isActive = pageNumber === currentPage;

          return (
            <Button
              key={pageNumber}
              variant={isActive ? "primary" : "ghost"}
              size="sm"
              theme={theme}
              onClick={() => this.handlePageChange(pageNumber)}
              className={css`
                font-size: ${theme.typography.fontSize.sm};
              `}
            >
              {pageNumber}
            </Button>
          );
        })}
        </Container>

        <Button
          variant="ghost"
          size="sm"
          theme={theme}
          onClick={() => this.handlePageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className={css`
            font-size: ${theme.typography.fontSize.sm};
          `}
        >
          Next
        </Button>
      </Container>
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): ReactNode => {
  const { theme, emptyMessage = 'No results found', emptyIcon } = this.props;

  return (
    <Container variant="default" className={css`
        text-align: center;
        padding: ${theme.spacing['3xl']} ${theme.spacing.xl};
        color: ${theme.colors.text.secondary};
      `}>
      {emptyIcon && (
        <Container variant="default" className={css`
            font-size: ${theme.typography.fontSize['4xl']};
            margin-bottom: ${theme.spacing.lg};
          `}>
          <Text variant="body1">{emptyIcon}</Text>
        </Container>
      )}

      <Container variant="default" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.medium};
        `}>
        <Text variant="body1">{emptyMessage}</Text>
      </Container>
    </Container>
  );
}

  render(): ReactNode {
    const { theme, style, testId, results = [], isLoading = false } = this.props;
    const { currentPage } = this.state;

    return (
      <Container
        variant="default"
        style={style}
        testId={testId}
        className={this.getSearchResultsClasses()}
        role="main"
        aria-label="Search results"
      >
        {this.renderSearchHeader()}

        {isLoading ? (
          <LoadingState
            theme={theme}
            message="Searching..."
            variant="default"
            size="lg"
            className="searchresults-loading"
          />
        ) : results && results.length > 0 ? (
          <Container variant="default">
            {results.map((result: any, index: number) =>
              this.renderResultItem(result, index)
            )}
            {this.renderPagination()}
          </Container>
        ) : (
          this.renderEmptyState()
        )}
      </Container>
    );
  }
}

export default SearchResults;
