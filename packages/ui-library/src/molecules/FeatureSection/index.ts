/**
 * FeatureSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for FeatureSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { FeatureSection as default } from './FeatureSection';

// Feature section variants
export { default as GridFeatureSection } from './GridFeatureSection';
export { default as TimelineFeatureSection } from './TimelineFeatureSection';
export { default as TabbedFeatureSection } from './TabbedFeatureSection';

// Interface exports
export type {
  IFeatureSectionProps,
  IFeatureSectionStyleConfig,
  IFeatureSectionState,
  FeatureItem,
  FeatureCategory,
  FeatureSectionAction,
  FeatureSectionVariant,
  FeatureSectionLayout,
  IGridFeatureItem,
  IGridFeatureSectionProps,
  ITimelineFeatureItem,
  ITimelineFeatureSectionProps,
  IFeatureCategory as ITabbedFeatureCategory,
  ITabbedFeatureItem,
  ITabbedFeatureSectionProps
} from './interfaces';

// Style exports
export {
  createFeatureSectionStyles,
  createResponsiveStyles,
  createFeatureSectionAnimations
} from './styles';
