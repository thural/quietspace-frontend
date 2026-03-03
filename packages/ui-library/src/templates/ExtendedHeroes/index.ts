/**
 * Extended Heroes - Template Components
 * 
 * Enterprise-grade extended hero components with comprehensive hero section
 * variants, video backgrounds, and form integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components
export { default as SplitHero } from './SplitHero';
export { default as VideoHero } from './VideoHero';
export { default as IllustrationHero } from './IllustrationHero';
export { default as FormHero } from './FormHero';

// Type exports
export type {
  ISplitHeroProps,
  IVideoHeroProps,
  IIllustrationHeroProps,
  IFormHeroProps,
  IExtendedHeroState,
  ExtendedHeroType,
  ExtendedHeroVariant,
  ExtendedHeroSize,
  ExtendedHeroAlignment,
  HeroAction,
  HeroContent,
  ExtendedHeroConfig
} from './interfaces/ExtendedHeroes.types';

// Style exports
export {
  createExtendedHeroStyles,
  createHeroContentStyles,
  createHeroFormStyles,
  createHeroIllustrationStyles
} from './styles/ExtendedHeroes.styles';
