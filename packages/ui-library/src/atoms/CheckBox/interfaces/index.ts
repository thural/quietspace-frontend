/**
 * CheckBox Interfaces Index - Revolutionary Atomic Architecture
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
export type { IBaseCheckBoxProps, CheckBoxSize, ICheckBoxStyleConfig } from './ICheckBox.base';

// Interactive Components (Display + Interaction)
export type { IInteractiveCheckBoxProps, ICheckBoxValidationResult, ICheckBoxAnalyticsData } from './ICheckBox.interactive';

// ────────────────────────────────────────────────────────────────────────────────
// 🎯 UNIFIED COMPONENT EXPORTS (Backward Compatible)
// ────────────────────────────────────────────────────────────────────────────────

// Unified Interface (Complete functionality)
export type { ICheckBoxProps } from './ICheckBox';

// Legacy Interface (Backward compatible)
export type { ILegacyCheckBoxProps, CheckBoxProps } from './ICheckBox';

// ────────────────────────────────────────────────────────────────────────────────
// 📦 TYPE EXPORTS (Development Support)
// ────────────────────────────────────────────────────────────────────────────────

// State interface
export type { ICheckBoxState } from './ICheckBox';

// Methods interface
export type { ICheckBoxMethods } from './ICheckBox';
