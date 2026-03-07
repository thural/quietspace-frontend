/**
 * FlexContainer Interfaces Export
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
export type { IBaseFlexContainerProps } from './IFlexContainer.base';

// Interactive Components (Display + Interaction)
export type { IInteractiveFlexContainerProps } from './IFlexContainer.interactive';

// ────────────────────────────────────────────────────────────────────────────────
// 🎯 UNIFIED COMPONENT EXPORTS (Backward Compatible)
// ────────────────────────────────────────────────────────────────────────────────

// Unified Interface (Complete functionality)
export type { IFlexContainerProps } from './IFlexContainer';

// Legacy Interface (Backward compatible)
export type { ILegacyFlexContainerProps, FlexContainerProps } from './IFlexContainer';

// ────────────────────────────────────────────────────────────────────────────────
// 📦 TYPE EXPORTS (Development Support)
// ────────────────────────────────────────────────────────────────────────────────

// Component types for development
export type {
    FlexDirection,
    FlexWrap,
    FlexJustify,
    FlexAlign,
    FlexAlignSelf,
    SpacingSize
} from './IFlexContainer.base';
