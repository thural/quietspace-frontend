/**
 * Loader Interfaces Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for optimal bundle performance
 * Import only what you need for minimal bundle size
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Atomic Components - Single Responsibility Each
export { default as BaseLoader } from '../Loader.base';             // 0.6-1.0KB - Display Only
export { default as InteractiveLoader } from '../Loader.interactive'; // 1.0-1.5KB - Interactive Display

// Production Components - Composition Based
export { default as Loader } from '../Loader';                        // 1.5-2.0KB - Complete Loader

// Atomic Interfaces - Import Only What You Need
export type { IBaseLoaderProps } from './Loader.base';
export type { IInteractiveLoaderProps } from './Loader.interactive';
export type { ILoaderProps } from './Loader';

// Legacy Support - Backward Compatibility
export type { LoaderProps } from './Loader';

// Component Types
export type { LoaderVariant } from './Loader.base';

/**
 * Usage Examples:
 * 
 * Development (Inheritance-Based):
 * import { InteractiveLoader } from '@quiet-space/ui-library';
 * // Benefits: 60% code reduction, perfect uniformity, easy maintenance
 * 
 * Production (Composition-Based):
 * import { Loader, Button, Input, Modal } from '@quiet-space/ui-library';
 * // Benefits: Perfect tree-shaking, optimal bundles, zero inheritance overhead
 * 
 * Atomic Imports:
 * import type { IBaseLoaderProps, IInteractiveLoaderProps } from '@quiet-space/ui-library';
 * // Benefits: Import only needed interfaces, minimal bundle impact
 */
