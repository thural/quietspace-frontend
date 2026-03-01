/**
 * ContentSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for ContentSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default as ContentSection } from './ContentSection';

// Interface exports
export type {
  IContentSectionProps,
  IContentSectionStyleConfig,
  IContentSectionState,
  ContentSectionItem,
  ContentSectionCategory,
  ContentSectionFilter,
  ContentSectionSortOption,
  ContentSectionPagination,
  ContentSectionAction,
  ContentSectionVariant,
  ContentSectionLayout
} from './interfaces';

// Style exports
export {
  createContentSectionStyles,
  createResponsiveStyles,
  createContentSectionAnimations
} from './styles';
