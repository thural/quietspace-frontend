/**
 * Space Interfaces Index - Revolutionary Atomic Architecture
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
export type { IBaseSpaceProps } from './ISpace.base';

// Interactive Components (Display + Interaction)
export type { IInteractiveSpaceProps } from './ISpace.interactive';

// ────────────────────────────────────────────────────────────────────────────────
// 🎯 UNIFIED COMPONENT EXPORTS (Backward Compatible)
// ────────────────────────────────────────────────────────────────────────────────

// Unified Interface (Complete functionality)
export type { ISpaceProps } from './ISpace';

// Legacy Interface (Backward compatible)
export type { ILegacySpaceProps, SpaceProps } from './ISpace';

// ────────────────────────────────────────────────────────────────────────────────
// 📦 TYPE EXPORTS (Development Support)
// ────────────────────────────────────────────────────────────────────────────────

// Component types for development
export type { 
    SpaceSize,
    SpaceDirection,
    SpaceAlign,
    SpaceJustify
} from './ISpace.base';

// State interface
export type { ISpaceState } from './ISpace';
