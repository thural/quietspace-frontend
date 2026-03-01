/**
 * Form Component Barrel Export
 * 
 * Enterprise-grade Form atom component with complete exports
 * following modular architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main component export
export { default as Form } from './Form';

// Interface exports
export type {
  IFormProps,
  IFormStyleConfig,
  IFormState,
  IFormField,
  IFormValidation,
  IFormSubmission,
  IFormLayout
} from './interfaces';

// Style exports
export {
  createFormStyles,
  createFormFieldStyles,
  createFormLabelStyles,
  createFormInputStyles,
  createFormErrorStyles,
  createFormHelperTextStyles,
  createFormSubmitButtonStyles,
  createFormResponsiveStyles
} from './styles';
