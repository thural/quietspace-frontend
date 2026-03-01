/**
 * Badge Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Badge component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Badge';

// Interface exports
export type {
  IBadgeProps,
  IBadgeStyleConfig,
  IBadgeState,
  BadgeVariant,
  BadgeShape
} from './interfaces';

// Style exports
export {
  createBadgeStyles,
  createContainerStyles,
  createResponsiveStyles,
  createBadgeAnimations
} from './styles';
