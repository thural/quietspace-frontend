/**
 * FeedSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for FeedSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './FeedSection';

// Interface exports
export type {
  IFeedSectionProps,
  IFeedSectionStyleConfig,
  IFeedSectionState,
  FeedSectionPost,
  FeedSectionVariant,
  FeedSectionLayout,
  FeedSectionSortOption,
  FeedSectionFilterOption,
  FeedSectionPagination,
  FeedSectionAction
} from './interfaces';

// Style exports
export {
  createFeedSectionStyles,
  createResponsiveStyles,
  createFeedSectionAnimations
} from './styles';
