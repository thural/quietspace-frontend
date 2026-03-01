/**
 * FeedSection Organism Barrel Export
 * 
 * Enterprise-grade feed section component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as FeedSection } from './FeedSection';

// Interface exports
export type {
  IFeedSectionProps,
  IFeedSectionState,
  IFeedPost,
  IFeedPostAuthor,
  IFeedPostMedia,
  IFeedFilter,
  IFeedSort,
  IFeedLayout,
  IFeedThemeTokens,
  IFeedResponsive
} from './interfaces';

// Style exports
export {
  createFeedSectionStyles,
  createPostStyles,
  createFeedHeaderStyles,
  createFilterStyles,
  createLoadMoreStyles,
  createResponsiveStyles
} from './styles';
