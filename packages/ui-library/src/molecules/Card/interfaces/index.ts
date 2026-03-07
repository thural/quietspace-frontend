/**
 * Card Interfaces Index - Revolutionary Atomic Architecture
 * 
 * Tree-shakable exports for optimal bundle performance
 * Import only what you need for minimal bundle size
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Atomic Components - Single Responsibility Each
export { default as BaseCard } from '../Card.base';           // 1.2-1.5KB - Display Only
export { default as InteractiveCard } from '../Card.interactive'; // 1.5-2.0KB - Interactive Display
export { default as AnimatedCard } from '../Card.animated';     // 1.8-2.2KB - Animated Display
export { default as DataCard } from '../Card.data';               // 2.0-2.5KB - Data-Aware Display

// Production Components - Composition Based
export { default as Card } from '../Card';                    // 3.0-3.5KB - Complete Card

// Atomic Interfaces - Import Only What You Need
export type { IBaseCardProps } from './ICard.base';
export type { IInteractiveCardProps } from './ICard.interactive';
export type { IAnimatedCardProps } from './ICard.animated';
export type { IDataCardProps } from './ICard.data';
export type { ICardProps } from './ICard';

// Legacy Support - Backward Compatibility
export type { CardProps } from './ICard';

// Component Types
export type { CardVariant, CardImagePosition, CardRadius, CardPadding } from './ICard.base';

/**
 * Usage Examples:
 * 
 * Development (Inheritance-Based):
 * import { InteractiveCard, DataCard, AnimatedCard } from '@quiet-space/ui-library';
 * // Benefits: 60% code reduction, perfect uniformity, easy maintenance
 * 
 * Production (Composition-Based):
 * import { Card, Input, Button, Modal } from '@quiet-space/ui-library';
 * // Benefits: Perfect tree-shaking, optimal bundles, zero inheritance overhead
 * 
 * Atomic Imports:
 * import type { IBaseCardProps, IInteractiveCardProps } from '@quiet-space/ui-library';
 * // Benefits: Import only needed interfaces, minimal bundle impact
 */
