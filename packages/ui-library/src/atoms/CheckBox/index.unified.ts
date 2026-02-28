/**
 * Unified CheckBox Component Index - Consolidated
 * 
 * Consolidates exports from all checkbox implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as CheckBox } from './CheckBox.unified';
export type { ICheckBoxProps, ICheckBoxState, CheckBoxVariant } from './CheckBox.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as CheckBoxOriginal } from './CheckBox';
export { CheckBox as CheckBoxForms } from '../../components/forms/CheckBox';
export { default as CheckboxComponentOriginal } from '../CheckboxComponent/CheckboxComponent';
export { CheckboxComponent as CheckboxComponentForms } from '../../components/forms/CheckboxComponent';

// Legacy interfaces for backward compatibility
export type { ICheckBoxProps as ICheckBoxPropsLegacy } from './interfaces';

// Default export for convenience
export { default } from './CheckBox.unified';
