/**
 * Badge Component Barrel Export
 * 
 * Enterprise-grade Badge atom component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as Badge } from './Badge';

// Interface exports
export type {
  IBadgeProps,
  IBadgeStyleConfig,
  IBadgeState,
  BadgeVariant,
  BadgeShape,
  BadgePosition
} from './interfaces';

// Style exports
export type {
  BadgeVariant as StyleBadgeVariant,
  BadgeShape as StyleBadgeShape
} from './styles';

export {
  createBadgeStyles,
  createInteractiveBadgeStyles,
  createDotBadgeStyles,
  createCountBadgeStyles,
  createOverlayBadgeStyles,
  createResponsiveStyles
} from './styles';
