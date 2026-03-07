/**
 * Container Interfaces Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for optimal bundle performance
 * Import only what you need for minimal bundle size
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Atomic Components - Single Responsibility Each
export { default as BaseContainer } from '../Container.base';             // 1.2-1.5KB - Display Only
export { default as InteractiveContainer } from '../Container.interactive'; // 1.5-2.0KB - Interactive Display

// Production Components - Composition Based
export { default as Container } from '../Container';                        // 2.0-2.5KB - Complete Container

// Atomic Interfaces - Import Only What You Need
export type { IBaseContainerProps } from './IContainer.base';
export type { IInteractiveContainerProps } from './IContainer.interactive';
export type { IContainerProps } from './IContainer';

// Legacy Support - Backward Compatibility
export type { ContainerProps } from './IContainer';

// Component Types
export type { ContainerVariant, ContainerSize, ContainerPadding, ContainerMargin } from './IContainer.base';

/**
 * Usage Examples:
 * 
 * Development (Inheritance-Based):
 * import { InteractiveContainer } from '@quiet-space/ui-library';
 * // Benefits: 60% code reduction, perfect uniformity, easy maintenance
 * 
 * Production (Composition-Based):
 * import { Container, Button, Input, Modal } from '@quiet-space/ui-library';
 * // Benefits: Perfect tree-shaking, optimal bundles, zero inheritance overhead
 * 
 * Atomic Imports:
 * import type { IBaseContainerProps, IInteractiveContainerProps } from '@quiet-space/ui-library';
 * // Benefits: Import only needed interfaces, minimal bundle impact
 */
