/**
 * Progress Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Progress components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Progress';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseProgress } from './Progress.base';
export { default as InteractiveProgress } from './Progress.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseProgressProps,
    ProgressVariant,
    ProgressSize,
    ProgressType,
    ProgressStatus,
    ProgressShape
} from './interfaces/IProgress.base';
export type { IInteractiveProgressProps } from './interfaces/IProgress.interactive';

// Legacy interface exports for backward compatibility
export type { IProgressProps } from './interfaces/Progress';

// Style exports
export { progressStripes, createProgressContainerStyles, createProgressBarStyles } from './styles';
