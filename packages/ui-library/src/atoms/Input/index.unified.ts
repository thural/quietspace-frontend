/**
 * Unified Input Component Index - Consolidated
 * 
 * Consolidates exports from all input implementations into a single
 * comprehensive index with clean exports and backward compatibility.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

// Main consolidated component
export { default as Input } from './Input.unified';
export type { IInputProps, IInputState, InputVariant, InputType } from './Input.unified';

// Backward compatibility exports
// Export the original implementations for migration compatibility
export { default as InputOriginal } from './Input';
export { default as InputStyled } from '../../components/forms/InputStyled';
export { default as InputInteractive } from '../../components/interactive/Input';
export { default as InputBoxStyled } from '../../molecules/InputBoxStyled/InputBoxStyled';

// Legacy interfaces for backward compatibility
export type { IInputProps as IInputPropsLegacy } from './interfaces';

// Default export for convenience
export { default } from './Input.unified';
