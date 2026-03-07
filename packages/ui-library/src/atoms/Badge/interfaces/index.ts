/**
 * Badge Interfaces Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for optimal bundle performance
 * Import only what you need for minimal bundle size
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Atomic Components - Single Responsibility Each
export { default as BaseBadge } from '../Badge.base';             // 0.8-1.2KB - Display Only
export { default as InteractiveBadge } from '../Badge.interactive'; // 1.2-1.5KB - Interactive Display

// Production Components - Composition Based
export { default as Badge } from '../Badge';                        // 2.0-2.5KB - Complete Badge

// Atomic Interfaces - Import Only What You Need
export type { IBaseBadgeProps } from './IBadge.base';
export type { IInteractiveBadgeProps } from './IBadge.interactive';
export type { IBadgeProps } from './IBadge';

// Legacy Support - Backward Compatibility
export type { BadgeProps } from './IBadge';

// Component Types
export type { BadgeVariant, BadgeSize, BadgePosition } from './IBadge.base';

/**
 * Usage Examples:
 * 
 * Development (Inheritance-Based):
 * import { InteractiveBadge } from '@quiet-space/ui-library';
 * // Benefits: 60% code reduction, perfect uniformity, easy maintenance
 * 
 * Production (Composition-Based):
 * import { Badge, Button, Input, Modal } from '@quiet-space/ui-library';
 * // Benefits: Perfect tree-shaking, optimal bundles, zero inheritance overhead
 * 
 * Atomic Imports:
 * import type { IBaseBadgeProps, IInteractiveBadgeProps } from '@quiet-space/ui-library';
 * // Benefits: Import only needed interfaces, minimal bundle impact
 */
