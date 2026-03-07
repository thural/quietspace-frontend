/**
 * Badge Component Export - Hybrid Component Architecture
 * 
 * Hybrid barrel export combining inheritance-based development with 
 * composition-based production optimization for maximum benefits.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Hybrid Component Architecture
 */

// 🏗️ Hybrid Architecture Components - Inheritance-based for Development
export { default as BaseBadge } from './Badge.base';
export { default as InteractiveBadge } from './Badge.interactive';

// 📦 Production Components - Composition-based for Performance
export { default as Badge } from './Badge.unified';

// 🏗️ Hybrid Architecture Interfaces - Development Components
export type { IBaseBadgeState } from './Badge.base';
export type { IBaseBadgeProps } from './interfaces/IBadge.base';
export type { IInteractiveBadgeProps } from './interfaces/IBadge.interactive';
export type { IInteractiveBadgeState } from './Badge.interactive';

// 📦 Production Interfaces - Performance Components
export type { IBadgeProps, IBadgeState } from './Badge.unified';

// Style exports
export type {
  BadgeVariant as StyleBadgeVariant,
  BadgeShape as StyleBadgeShape
} from './styles';

export {
  createBadgeStyles,
  createInteractiveBadgeStyles,
  createDotBadgeStyles,
  createCountBadgeStyles,
  createOverlayBadgeStyles,
  createResponsiveStyles
} from './styles';
