/**
 * Form Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Form component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Form';

// Interface exports
export type {
  IFormProps,
  IFormStyleConfig,
  IFormState,
  IFormField,
  IFormRule,
  IFormValidationResult,
  FormVariant,
  FormLayout
} from './interfaces';

// Style exports
export {
  createFormStyles,
  createResponsiveStyles,
  createFormAnimations
} from './styles';
