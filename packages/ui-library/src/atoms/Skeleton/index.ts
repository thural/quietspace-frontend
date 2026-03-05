/**
 * Skeleton Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Skeleton components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { Skeleton } from './Skeleton';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseSkeleton } from './Skeleton.base';
export { default as InteractiveSkeleton } from './Skeleton.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseSkeletonProps,
    SkeletonVariant,
    SkeletonSize,
    SkeletonShape,
    SkeletonAnimation,
    SkeletonLoadingState
} from './interfaces/ISkeleton.base';
export type { IInteractiveSkeletonProps } from './interfaces/ISkeleton.interactive';

// Legacy interface exports for backward compatibility
export type { ISkeletonProps } from './interfaces';

// Style exports
export {
    createSkeletonContainerStyles
} from './styles';
