/**
 * SearchResults Component Export - Enterprise Architecture
 * 
 * Clean barrel export for SearchResults component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './SearchResults';

// Interface exports
export type {
  ISearchResultsProps,
  ISearchResultsStyleConfig,
  ISearchResultsState,
  SearchResultsResult,
  SearchResultsVariant,
  SearchResultsLayout,
  SearchResultsSortOption,
  SearchResultsFilterOption,
  SearchResultsPagination
} from './interfaces';

// Style exports
export {
  createSearchResultsStyles,
  createResponsiveStyles,
  createSearchResultsAnimations
} from './styles';
