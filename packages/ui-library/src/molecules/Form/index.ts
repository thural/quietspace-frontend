/**
 * FormContainer Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic FormContainer components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseFormContainer } from './FormContainer.base';
export { default as InteractiveFormContainer } from './FormContainer.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type { 
    IBaseFormContainerProps, 
    FormLayout, 
    FormSize, 
    FormValidationStatus 
} from './interfaces/IFormContainer.base';
export type { 
    IInteractiveFormContainerProps, 
    FormFieldValidation, 
    FormData 
} from './interfaces/IFormContainer.interactive';
