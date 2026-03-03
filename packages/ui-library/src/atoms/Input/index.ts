/**
 * Input Component Index
 * 
 * Clean barrel export for consolidated Input component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

// Component export
export { default as Input } from './Input';

// Input variants
export { default as NumberInput } from './NumberInput';
export { default as EnhancedFileInput } from './EnhancedFileInput';

// Interface exports
export type {
    IInputProps,
    IInputState,
    IInputStyleConfig,
    InputVariant,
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
