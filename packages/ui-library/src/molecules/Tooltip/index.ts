/**
 * Tooltip Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Tooltip component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Tooltip';

// Interface exports
export type {
  ITooltipProps,
  ITooltipStyleConfig,
  ITooltipState,
  TooltipVariant,
  TooltipPosition,
  TooltipTrigger
} from './interfaces';

// Style exports
export {
  createTooltipStyles,
  createTooltipPositioning,
  createResponsiveStyles,
  createTooltipAnimations
} from './styles';
