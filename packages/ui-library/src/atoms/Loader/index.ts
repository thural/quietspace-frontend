/**
 * Loader Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Loader components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { Loader } from './Loader';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseLoader } from './Loader.base';
export { default as InteractiveLoader } from './Loader.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
    IBaseLoaderProps,
    LoaderVariant,
    LoaderSize,
    LoaderType,
    LoaderSpeed
} from './interfaces/ILoader.base';
export type { IInteractiveLoaderProps } from './interfaces/ILoader.interactive';

// Legacy interface exports for backward compatibility
export type { ILoaderProps } from './interfaces';

// Style exports
export {
    spinKeyframes,
    createLoaderContainerStyles,
    createSpinnerStyles,
    createDotsLoaderStyles,
    createPulseLoaderStyles,
    createBarsLoaderStyles,
    createLoaderTextStyles,
    // Legacy exports for backward compatibility
    createContainerStyles
} from './styles';
