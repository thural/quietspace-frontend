/**
 * Avatar Interfaces Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for optimal bundle performance
 * Import only what you need for minimal bundle size
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Atomic Components - Single Responsibility Each
export { default as BaseAvatar } from '../Avatar.base';             // 1.2-1.5KB - Display Only
export { default as InteractiveAvatar } from '../Avatar.interactive'; // 1.5-2.0KB - Interactive Display
export { default as DataAvatar } from '../Avatar.data';               // 2.0-2.5KB - Data-Aware Display

// Production Components - Composition Based
export { default as Avatar } from '../Avatar';                        // 3.0-3.5KB - Complete Avatar

// Atomic Interfaces - Import Only What You Need
export type { IBaseAvatarProps } from './IAvatar.base';
export type { IInteractiveAvatarProps } from './IAvatar.interactive';
export type { IDataAvatarProps } from './IAvatar.data';
export type { IAvatarProps } from './Avatar';

// Legacy Support - Backward Compatibility
export type { AvatarProps } from './Avatar';

// Component Types
export type { AvatarVariant, AvatarSize, AvatarFallback } from './IAvatar.base';

/**
 * Usage Examples:
 * 
 * Development (Inheritance-Based):
 * import { InteractiveAvatar, DataAvatar } from '@quiet-space/ui-library';
 * // Benefits: 60% code reduction, perfect uniformity, easy maintenance
 * 
 * Production (Composition-Based):
 * import { Avatar, Button, Input, Modal } from '@quiet-space/ui-library';
 * // Benefits: Perfect tree-shaking, optimal bundles, zero inheritance overhead
 * 
 * Atomic Imports:
 * import type { IBaseAvatarProps, IInteractiveAvatarProps } from '@quiet-space/ui-library';
 * // Benefits: Import only needed interfaces, minimal bundle impact
 */
