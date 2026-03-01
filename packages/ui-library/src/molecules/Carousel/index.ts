/**
 * Carousel Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Carousel component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Carousel';

// Interface exports
export type {
  ICarouselProps,
  ICarouselStyleConfig,
  ICarouselState,
  ICarouselSlide,
  ICarouselNavigation,
  CarouselVariant,
  CarouselAnimation
} from './interfaces';

// Style exports
export {
  createCarouselStyles,
  createResponsiveStyles,
  createCarouselAnimations
} from './styles';
