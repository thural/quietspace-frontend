/**
 * Rating Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Rating component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Rating';

// Interface exports
export type {
  IRatingProps,
  IRatingStyleConfig,
  IRatingState,
  RatingVariant,
  RatingIcon,
  RatingPrecision
} from './interfaces';

// Style exports
export {
  createRatingStyles,
  createResponsiveStyles,
  createRatingAnimations
} from './styles';
