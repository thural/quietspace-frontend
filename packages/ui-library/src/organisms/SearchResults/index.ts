/**
 * SearchResults Organism Barrel Export
 * 
 * Enterprise-grade search results component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as SearchResults } from './SearchResults';

// Interface exports
export type {
  ISearchResultsProps,
  ISearchResultsState,
  ISearchResultItem,
  ISearchFilter,
  ISearchSortOption,
  ISearchPagination,
  ISearchResultsLayout,
  ISearchResultsThemeTokens,
  ISearchResultsResponsive
} from './interfaces';

// Style exports
export {
  createSearchResultsStyles,
  createResultItemStyles,
  createFilterStyles,
  createPaginationStyles,
  createResponsiveStyles
} from './styles';
