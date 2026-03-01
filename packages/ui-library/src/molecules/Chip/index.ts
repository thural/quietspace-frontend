/**
 * Chip Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Chip component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Chip';

// Interface exports
export type {
  IChipProps,
  IChipStyleConfig,
  IChipState,
  ChipVariant,
  ChipSize,
  ChipShape
} from './interfaces';

// Style exports
export {
  createChipStyles,
  createResponsiveStyles,
  createChipAnimations
} from './styles';
