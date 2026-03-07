/**
 * Divider Interfaces Index - Revolutionary Atomic Architecture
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
export type { IBaseDividerProps } from './IDivider.base';

// Interactive Components (Display + Interaction)
export type { IInteractiveDividerProps } from './IDivider.interactive';

// ────────────────────────────────────────────────────────────────────────────────
// 🎯 UNIFIED COMPONENT EXPORTS (Backward Compatible)
// ────────────────────────────────────────────────────────────────────────────────

// Unified Interface (Complete functionality)
export type { IDividerProps } from './IDivider';

// Legacy Interface (Backward compatible)
export type { ILegacyDividerProps, DividerProps } from './IDivider';

// ────────────────────────────────────────────────────────────────────────────────
// 📦 TYPE EXPORTS (Development Support)
// ────────────────────────────────────────────────────────────────────────────────

// Component types for development
export type { 
    DividerOrientation,
    DividerVariant,
    DividerSize,
    DividerLabelPosition
} from './IDivider.base';

// State interface
export type { IDividerState } from './IDivider';
