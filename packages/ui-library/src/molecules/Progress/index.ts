/**
 * Progress Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Progress component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Progress';

// Interface exports
export type {
  IProgressProps,
  IProgressStyleConfig,
  IProgressState,
  ProgressVariant,
  ProgressShape
} from './interfaces';

// Style exports
export {
  createProgressStyles,
  createContainerStyles,
  createResponsiveStyles,
  createProgressAnimations
} from './styles';
