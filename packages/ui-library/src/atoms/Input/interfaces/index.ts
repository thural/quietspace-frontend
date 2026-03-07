/**
 * Input Interfaces Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for optimal bundle performance
 * Import only what you need for minimal bundle size
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Atomic Components - Single Responsibility Each
export { default as BaseInput } from '../Input.base';             // 1.2-1.5KB - Display Only
export { default as InteractiveInput } from '../Input.interactive'; // 1.5-2.0KB - Interactive Display
export { default as ValidatedInput } from '../Input.validated'; // 1.8-2.2KB - Validated Display
export { default as DataInput } from '../Input.data';               // 2.0-2.5KB - Data-Aware Display

// Production Components - Composition Based
export { default as Input } from '../Input';                        // 3.0-3.5KB - Complete Input

// Atomic Interfaces - Import Only What You Need
export type { IBaseInputProps } from './IInput.base';
export type { IInteractiveInputProps } from './IInput.interactive';
export type { IValidatedInputProps } from './IInput.validated';
export type { IDataInputProps } from './IInput.data';
export type { IInputProps } from './Input';

// Legacy Support - Backward Compatibility
export type { InputProps } from './Input';

// Component Types
export type { InputVariant, InputType } from './IInput.base';

/**
 * Usage Examples:
 * 
 * Development (Inheritance-Based):
 * import { InteractiveInput, ValidatedInput, DataInput } from '@quiet-space/ui-library';
 * // Benefits: 60% code reduction, perfect uniformity, easy maintenance
 * 
 * Production (Composition-Based):
 * import { Input, Button, Card, Modal } from '@quiet-space/ui-library';
 * // Benefits: Perfect tree-shaking, optimal bundles, zero inheritance overhead
 * 
 * Atomic Imports:
 * import type { IBaseInputProps, IValidatedInputProps } from '@quiet-space/ui-library';
 * // Benefits: Import only needed interfaces, minimal bundle impact
 */
