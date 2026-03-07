/**
 * Skeleton Interfaces Index - Revolutionary Atomic Architecture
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
export { default as BaseSkeleton } from '../Skeleton.base';
export type { IBaseSkeletonProps } from './ISkeleton.base';

// Interactive Components (Display + Interaction)
export { default as InteractiveSkeleton } from '../Skeleton.interactive';
export type { IInteractiveSkeletonProps } from './ISkeleton.interactive';

// ────────────────────────────────────────────────────────────────────────────────
// 🎯 UNIFIED COMPONENT EXPORTS (Backward Compatible)
// ────────────────────────────────────────────────────────────────────────────────

// Unified Component (Complete functionality)
export { Skeleton } from '../Skeleton';

// Unified Interface (Complete functionality)
export type { ISkeletonProps } from './ISkeleton';

// ────────────────────────────────────────────────────────────────────────────────
// 📦 LEGACY EXPORTS (Backward Compatible)
// ────────────────────────────────────────────────────────────────────────────────

// Legacy interface for existing code
export type { ISkeletonProps as SkeletonProps } from './ISkeleton';

// ────────────────────────────────────────────────────────────────────────────────
// 🎨 TYPE EXPORTS (Development Support)
// ────────────────────────────────────────────────────────────────────────────────

// Component types for development
export type {
    SkeletonVariant,
    SkeletonSize,
    SkeletonShape,
    SkeletonAnimation,
    SkeletonLoadingState
} from './ISkeleton.base';

// Component instance types
export type { BaseSkeleton as BaseSkeletonType } from '../Skeleton.base';
export type { InteractiveSkeleton as InteractiveSkeletonType } from '../Skeleton.interactive';
export type { Skeleton as SkeletonType } from '../Skeleton';
