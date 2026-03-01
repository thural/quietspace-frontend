/**
 * Switch Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Switch component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Switch';

// Interface exports
export type {
  ISwitchProps,
  ISwitchStyleConfig,
  ISwitchState,
  SwitchVariant
} from './interfaces';

// Style exports
export {
  createSwitchStyles,
  createResponsiveStyles,
  createSwitchAnimations
} from './styles';
