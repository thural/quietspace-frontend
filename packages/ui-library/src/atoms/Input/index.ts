/**
 * Input Component Export - Revolutionary Enhanced Tree-Shakable Architecture
 * 
 * Revolutionary barrel export for atomic Input components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Enhanced Tree-Shakable Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Input';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseInput } from './Input.base';
export { default as InteractiveInput } from './Input.interactive';
export { default as ValidatedInput } from './Input.validated';
export { default as DataInput } from './Input.data';

// Unified component - Most common features (NEW)
export { default as Input } from './Input.unified';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseInputProps,
    InputVariant,
    InputType
} from './interfaces/IInput.base';
export type { IInteractiveInputProps } from './interfaces/IInput.interactive';
export type { IValidatedInputProps } from './interfaces/IInput.validated';
export type {
    IDataInputProps,
    IInputDataState,
    InputDataFetchCallback
} from './interfaces/IInput.data';

// Unified component interfaces (NEW)
export type { IInputProps, IInputState } from './Input.unified';

// Legacy interface exports for backward compatibility
export type {
    IInputProps as ILegacyInputProps,
    IInputStyleConfig
} from './interfaces';

// Style exports
export {
    createInputStyles
} from './styles';
