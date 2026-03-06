/**
 * Card Component Export - Revolutionary Enhanced Tree-Shakable Architecture
 * 
 * Revolutionary barrel export for atomic Card components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Enhanced Tree-Shakable Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Card';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseCard } from './Card.base';
export { default as InteractiveCard } from './Card.interactive';
export { default as AnimatedCard } from './Card.animated';
export { default as DataCard } from './Card.data';

// Unified component - Most common features (NEW)
export { default as Card } from './Card.unified';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBaseCardProps,
  CardVariant
} from './interfaces/ICard.base';
export type { IInteractiveCardProps } from './interfaces/ICard.interactive';
export type { IAnimatedCardProps } from './interfaces/ICard.animated';
export type {
  IDataCardProps,
  ICardDataState,
  CardDataFetchCallback
} from './interfaces/ICard.data';

// Unified component interfaces (NEW)
export type { ICardProps, ICardState } from './Card.unified';

// Legacy interface exports for backward compatibility
export type {
  ICardProps as ILegacyCardProps,
  ICardStyleConfig,
  ICardState as ILegacyCardState
} from './interfaces';

// Style exports
export {
  createCardStyles,
  createImageStyles,
  createResponsiveStyles
} from './styles';
