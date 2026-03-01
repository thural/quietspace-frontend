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
export { default as FeatureSection } from './FeatureSection';

// Interface exports
export type {
  IFeatureSectionProps,
  IFeatureSectionStyleConfig,
  IFeatureSectionState,
  FeatureItem,
  FeatureCategory,
  FeatureSectionAction,
  FeatureSectionVariant,
  FeatureSectionLayout
} from './interfaces';

// Style exports
export {
  createFeatureSectionStyles,
  createResponsiveStyles,
  createFeatureSectionAnimations
} from './styles';
