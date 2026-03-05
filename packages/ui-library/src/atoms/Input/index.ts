/**
 * Input Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Input components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default as Input } from './Input';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseInput } from './Input.base';
export { default as InteractiveInput } from './Input.interactive';
export { default as ValidatedInput } from './Input.validated';

// Input variants (legacy)
export { default as NumberInput } from './NumberInput';
export { default as EnhancedFileInput } from './EnhancedFileInput';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseInputProps,
    InputVariant,
    InputType
} from './interfaces/IInput.base';
export type { IInteractiveInputProps } from './interfaces/IInput.interactive';
export type { IValidatedInputProps } from './interfaces/IInput.validated';

// Legacy interface exports for backward compatibility
export type {
    IInputProps,
    IInputState,
    IInputStyleConfig,
    InputProps
} from './interfaces';

// Style exports
export {
    createInputStyles,
    createBaseInputStyles,
    createVariantStyles,
    createSizeStyles,
    createStateStyles,
    createContainerStyles
} from './styles';
