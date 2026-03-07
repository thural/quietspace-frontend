/**
 * CheckBox Component Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for atomic components and interfaces
 * Maximum code reuse with SOLID compliance
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// ────────────────────────────────────────────────────────────────────────────────
// 🏗️ ATOMIC COMPONENT EXPORTS (Tree-Shakable)
// ────────────────────────────────────────────────────────────────────────────────

// Base Components (Display-only)
export { default as BaseCheckBox } from './CheckBox.base';

// Interactive Components (Display + Interaction) 
export { default as InteractiveCheckBox } from './CheckBox.interactive';

// Unified Component (Complete functionality)
export { default as CheckBox } from './CheckBox';

// ────────────────────────────────────────────────────────────────────────────────
// 🎯 INTERFACE EXPORTS (Tree-Shakable)
// ────────────────────────────────────────────────────────────────────────────────

// Atomic Interfaces
export type {
    IBaseCheckBoxProps,
    CheckBoxSize,
    ICheckBoxStyleConfig
} from './interfaces/ICheckBox.base';

export type {
    IInteractiveCheckBoxProps,
    ICheckBoxValidationResult,
    ICheckBoxAnalyticsData
} from './interfaces/ICheckBox.interactive';

// Unified Interface
export type {
    ICheckBoxProps,
    ICheckBoxState,
    ICheckBoxMethods,
    ILegacyCheckBoxProps,
    CheckBoxProps
} from './interfaces/ICheckBox';

// ────────────────────────────────────────────────────────────────────────────────
// 📦 LEGACY EXPORTS (Backward Compatible)
// ────────────────────────────────────────────────────────────────────────────────

// Legacy exports for backward compatibility
export type { ICheckBoxProps as CheckBoxPropsLegacy } from './interfaces/ICheckBox';
