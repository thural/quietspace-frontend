/**
 * Progress Interfaces Index - Tree-Shakable Exports
 * 
 * Revolutionary atomic interface exports for maximum code reuse
 * and optimal bundle performance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// ────────────────────────────────────────────────────────────────────────────────
// ATOMIC COMPONENTS - Tree-Shakable (0.8-2.2KB each)
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Base Progress Component - Display Only (0.8KB)
 * Single Responsibility: Progress display and rendering
 */
export { default as BaseProgress } from '../Progress.base';

/**
 * Interactive Progress Component - Interactive Display (1.5KB)
 * Single Responsibility: Progress display with interaction capabilities
 */
export { default as InteractiveProgress } from '../Progress.interactive';

/**
 * Unified Progress Component - Complete Functionality (2.2KB)
 * Single Responsibility: Complete progress functionality
 */
export { default as Progress } from '../Progress';

// ────────────────────────────────────────────────────────────────────────────────
// ATOMIC INTERFACES - Tree-Shakable Types
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Base Progress Interface - Display Functionality
 */
export type { IBaseProgressProps } from './IProgress.base';

/**
 * Interactive Progress Interface - Interaction Functionality
 */
export type { IInteractiveProgressProps } from './IProgress.interactive';

/**
 * Unified Progress Interface - Complete Functionality
 */
export type { IProgressProps } from './IProgress';

// ────────────────────────────────────────────────────────────────────────────────
// LEGACY INTERFACES - Backward Compatibility
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Legacy Progress Interface - Backward Compatibility
 * @deprecated Use IProgressProps instead
 */
export type { ProgressProps } from './IProgress';

// ────────────────────────────────────────────────────────────────────────────────
// PROGRESS TYPES - Utility Types
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Progress Variant Types
 */
export type { ProgressVariant } from './IProgress.base';

/**
 * Progress Size Types
 */
export type { ProgressSize } from './IProgress.base';

/**
 * Progress Type Types
 */
export type { ProgressType } from './IProgress.base';

/**
 * Progress Status Types
 */
export type { ProgressStatus } from './IProgress.base';

/**
 * Progress Shape Types
 */
export type { ProgressShape } from './IProgress.base';

// ────────────────────────────────────────────────────────────────────────────────
// COMPONENT ALIASES - Development Convenience
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Component Type Aliases for Development
 * Note: These are string-based type aliases for development convenience
 */
export type ProgressComponentType = 'Progress';
export type BaseProgressComponentType = 'BaseProgress';
export type InteractiveProgressComponentType = 'InteractiveProgress';

// ────────────────────────────────────────────────────────────────────────────────
// USAGE EXAMPLES - Development Documentation
// ────────────────────────────────────────────────────────────────────────────────

/**
 * @example Development Usage - Atomic Components
 * ```typescript
 * import { BaseProgress, InteractiveProgress } from '@quiet-space/ui-library/Progress';
 * 
 * // Display-only progress (0.8KB)
 * <BaseProgress percent={60} variant="primary" />
 * 
 * // Interactive progress (1.5KB)
 * <InteractiveProgress percent={60} onProgressChange={handleProgressChange} />
 * ```
 */

/**
 * @example Production Usage - Unified Component
 * ```typescript
 * import { Progress } from '@quiet-space/ui-library/Progress';
 * 
 * // Complete progress functionality (2.2KB)
 * <Progress percent={60} variant="primary" onProgressChange={handleProgressChange} />
 * ```
 */

/**
 * @example Interface Usage - Type Safety
 * ```typescript
 * import type { IProgressProps, IBaseProgressProps } from '@quiet-space/ui-library/Progress';
 * 
 * // Complete progress interface
 * const progressProps: IProgressProps = {
 *   percent: 60,
 *   variant: 'primary',
 *   onProgressChange: handleProgressChange
 * };
 * 
 * // Base progress interface
 * const baseProgressProps: IBaseProgressProps = {
 *   percent: 60,
 *   variant: 'primary'
 * };
 * ```
 */
