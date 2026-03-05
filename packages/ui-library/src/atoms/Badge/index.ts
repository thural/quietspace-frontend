/**
 * Badge Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Badge components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default as Badge } from './Badge';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseBadge } from './Badge.base';
export { default as InteractiveBadge } from './Badge.interactive';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBaseBadgeProps,
  BadgeVariant,
  BadgeSize,
  BadgePosition
} from './interfaces/IBadge.base';
export type { IInteractiveBadgeProps } from './interfaces/IBadge.interactive';

// Legacy interface exports for backward compatibility
export type {
  IBadgeProps,
  IBadgeStyleConfig,
  IBadgeState,
  BadgeShape
} from './interfaces';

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
