/**
 * HeroSection Component Export - Enterprise Architecture
 * 
 * Clean barrel export for HeroSection component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { HeroSection as default } from './HeroSection';

// Interface exports
export type {
  IHeroSectionProps,
  IHeroSectionStyleConfig,
  IHeroSectionState,
  HeroSectionAction,
  HeroSectionBackground,
  HeroSectionVariant,
  HeroSectionLayout
} from './interfaces';

// Style exports
export {
  createHeroSectionStyles,
  createResponsiveStyles,
  createHeroSectionAnimations
} from './styles';
