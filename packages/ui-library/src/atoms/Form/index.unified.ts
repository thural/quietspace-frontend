/**
 * Unified Form Component Index - Consolidated
 * 
 * Consolidates exports from all form implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Form } from './Form.unified';
export type { 
  IFormProps, 
  IFormState, 
  IFormField, 
  IFormValidationRule, 
  IFormFieldValidation, 
  IFormAction, 
  FormLayout, 
  FormVariant 
} from './Form.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as FormOriginal } from '../../components/forms/Form';
export { default as FormOrganism } from '../../organisms/Form';

// Default export for convenience
export { default } from './Form.unified';
