/**
 * Card Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Card component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Card';

// Interface exports
export type {
  ICardProps,
  ICardStyleConfig,
  ICardState,
  CardVariant
} from './interfaces';

// Style exports
export {
  createCardStyles,
  createImageStyles,
  createResponsiveStyles
} from './styles';
