/**
 * Stepper Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Stepper component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Stepper';

// Interface exports
export type {
  IStepperProps,
  IStepperStyleConfig,
  IStepperState,
  IStepperStep,
  StepperVariant,
  StepperOrientation,
  StepperStepStatus
} from './interfaces';

// Style exports
export {
  createStepperStyles,
  createResponsiveStyles,
  createStepperAnimations
} from './styles';
