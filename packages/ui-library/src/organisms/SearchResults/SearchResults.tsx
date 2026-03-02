/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { ISearchResultsProps, ISearchResultsState } from './interfaces/ISearchResults';
import {
  createSearchResultsStyles,
  createResultItemStyles,
  createFilterStyles,
  createPaginationStyles,
  createResponsiveStyles
} from './styles/SearchResults.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * SearchResults Organism Component
 * 
 * Enterprise-grade search results component with molecular composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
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
            <div className={css`
              display: flex;
              gap: ${theme.spacing.xs};
            `}>
              {filters.map((filter: any) => (
                <button
                  key={filter.id}
                  className={css`
                    background-color: ${selectedFilters.has(filter.id) ? theme.colors.brand[500] : theme.colors.neutral[100]};
                    color: ${selectedFilters.has(filter.id) ? theme.colors.background.transparent : theme.colors.text.primary};
                    border: 1px solid ${selectedFilters.has(filter.id) ? theme.colors.brand[500] : theme.colors.neutral[200]};
                    padding: ${theme.spacing.xs} ${theme.spacing.sm};
                    border-radius: ${theme.radius.sm};
                    font-size: ${theme.typography.fontSize.sm};
                    cursor: pointer;
                    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                    
                    &:hover {
                      background-color: ${selectedFilters.has(filter.id) ? theme.colors.brand[600] : theme.colors.neutral[200]};
                      border-color: ${selectedFilters.has(filter.id) ? theme.colors.brand[600] : theme.colors.neutral[300]};
                    }
                  `}
                  onClick={() => this.handleFilterChange(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          )}

          {showSort && (
            <div className={css`
              display: flex;
              gap: ${theme.spacing.xs};
            `}>
              {sortOptions.map((option: any) => (
                <button
                  key={option.id}
                  className={css`
                    background-color: ${sortBy === option.id ? theme.colors.brand[500] : theme.colors.neutral[100]};
                    color: ${sortBy === option.id ? theme.colors.background.transparent : theme.colors.text.primary};
                    border: 1px solid ${sortBy === option.id ? theme.colors.brand[500] : theme.colors.neutral[200]};
                    padding: ${theme.spacing.xs} ${theme.spacing.sm};
                    border-radius: ${theme.radius.sm};
                    font-size: ${theme.typography.fontSize.sm};
                    cursor: pointer;
                    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                    
                    &:hover {
                      background-color: ${sortBy === option.id ? theme.colors.brand[600] : theme.colors.neutral[200]};
                      border-color: ${sortBy === option.id ? theme.colors.brand[600] : theme.colors.neutral[300]};
                    }
                  `}
                  onClick={() => this.handleSortChange(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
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
      <div
        key={result.id || index}
        className={css`
          ${itemStyles}
          cursor: pointer;
          transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: ${theme.shadows.md};
          }
        `}
        onClick={() => this.handleResultClick(result)}
      >
        {showImages && result.image && (
          <div className={css`
            margin-bottom: ${theme.spacing.md};
          `}>
            <img
              src={result.image}
              alt={result.title}
              className={css`
                width: 100%;
                height: 200px;
                object-fit: cover;
                border-radius: ${theme.radius.md};
                background-color: ${theme.colors.neutral[100]};
              `}
            />
          </div>
        )}

        <div className={css`
          flex: 1;
        `}>
          <h3 className={css`
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
            margin: 0 0 ${theme.spacing.sm} 0;
            line-height: 1.3;
          `}>
            {result.title}
          </h3>

          {showDescriptions && result.description && (
            <p className={css`
              font-size: ${theme.typography.fontSize.base};
              color: ${theme.colors.text.secondary};
              line-height: 1.5;
              margin: 0 0 ${theme.spacing.md} 0;
            `}>
              {result.description}
            </p>
          )}

          {showMetadata && (
            <div className={css`
              display: flex;
              gap: ${theme.spacing.md};
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.text.secondary};
              margin-top: ${theme.spacing.md};
            `}>
              {result.category && (
                <span className={css`
                  background-color: ${theme.colors.brand[100]};
                  color: ${theme.colors.brand[700]};
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  border-radius: ${theme.radius.sm};
                `}>
                  {result.category}
                </span>
              )}

              {result.date && (
                <span className={css`
                  margin-left: auto;
                `}>
                  {new Date(result.date).toLocaleDateString()}
                </span>
              )}

              {result.author && (
                <span className={css`
                  margin-left: ${theme.spacing.md};
                `}>
                  by {result.author}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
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
      <div className={css`
        ${paginationStyles}
        display: flex;
        justify-content: center;
        align-items: center;
        gap: ${theme.spacing.sm};
        margin-top: ${theme.spacing.xl};
      `}>
        <button
          className={css`
            background-color: ${theme.colors.neutral[100]};
            color: ${theme.colors.text.primary};
            border: 1px solid ${theme.colors.neutral[200]};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
            
            &:hover {
              background-color: ${theme.colors.neutral[200]};
              border-color: ${theme.colors.neutral[300]};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          `}
          onClick={() => this.handlePageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
        >
          Previous
        </button>

        <div className={css`
          display: flex;
          gap: ${theme.spacing.xs};
          align-items: center;
        `}>
          {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
            const pageNumber = index + 1;
            const isActive = pageNumber === currentPage;

            return (
              <button
                key={pageNumber}
                className={css`
                  background-color: ${isActive ? theme.colors.brand[500] : theme.colors.neutral[100]};
                  color: ${isActive ? theme.colors.background.transparent : theme.colors.text.primary};
                  border: 1px solid ${isActive ? theme.colors.brand[500] : theme.colors.neutral[200]};
                  padding: ${theme.spacing.sm} ${theme.spacing.md};
                  border-radius: ${theme.radius.sm};
                  font-size: ${theme.typography.fontSize.sm};
                  cursor: pointer;
                  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                  
                  &:hover {
                    background-color: ${isActive ? theme.colors.brand[600] : theme.colors.neutral[200]};
                    border-color: ${isActive ? theme.colors.brand[600] : theme.colors.neutral[300]};
                  }
                `}
                onClick={() => this.handlePageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>

        <button
          className={css`
            background-color: ${theme.colors.neutral[100]};
            color: ${theme.colors.text.primary};
            border: 1px solid ${theme.colors.neutral[200]};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
            
            &:hover {
              background-color: ${theme.colors.neutral[200]};
              border-color: ${theme.colors.neutral[300]};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          `}
          onClick={() => this.handlePageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>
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
  };

  render(): ReactNode {
    const { theme, style, testId, results = [], isLoading = false } = this.props;
    const { currentPage } = this.state;

    return (
      <div
        style={style}
        test-id={testId}
        className={this.getSearchResultsClasses()}
        role="main"
        aria-label="Search results"
      >
        {this.renderSearchHeader()}

        {isLoading ? (
          <Container variant="default" className={css`
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 200px;
          `}>
            <Container variant="default" className={css`
              background-color: ${theme.colors.background.primary};
              padding: ${theme.spacing.lg};
              border-radius: ${theme.radius.md};
              box-shadow: ${theme.shadows.lg};
            `}>
              <Text variant="body1">Searching...</Text>
            </Container>
          </Container>
        ) : results && results.length > 0 ? (
          <Container variant="default" className={css`
            min-height: 400px;
          `}>
            {results.map((result: any, index: number) =>
              this.renderResultItem(result, index)
            )}

            {this.renderPagination()}
          </Container>
        ) : (
          this.renderEmptyState()
        )}
      </div>
    );
  }
}

export default SearchResults;
