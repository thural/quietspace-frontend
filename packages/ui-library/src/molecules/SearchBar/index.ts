/**
 * SearchBar Component Export - Enterprise Architecture
 * 
 * Clean barrel export for SearchBar component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './SearchBar';

// Interface exports
export type {
  ISearchBarProps,
  ISearchBarStyleConfig,
  ISearchBarState,
  ISearchBarSuggestion,
  SearchBarVariant,
  SearchBarSize
} from './interfaces';

// Style exports
export {
  createSearchBarStyles,
  createResponsiveStyles,
  createSearchBarAnimations
} from './styles';
