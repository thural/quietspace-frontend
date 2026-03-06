/**
 * Card Component Export - Revolutionary Atomic Architecture
 * 
 * Revolutionary barrel export for atomic Card components following
 * enterprise-grade class-based architecture patterns with maximum code reuse.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Legacy component export for backward compatibility
export { default } from './Card';

// Revolutionary atomic components - Tree-shakable exports
export { default as BaseCard } from './Card.base';
export { default as InteractiveCard } from './Card.interactive';
export { default as AnimatedCard } from './Card.animated';
export { default as DataCard } from './Card.data';

// Revolutionary atomic interfaces - Single Responsibility Principle
export type {
  IBaseCardProps,
  CardVariant,
  CardImagePosition,
  CardRadius,
  CardPadding
} from './interfaces/ICard.base';
export type { IInteractiveCardProps } from './interfaces/ICard.interactive';
export type { IAnimatedCardProps } from './interfaces/ICard.animated';
export type {
  IDataCardProps,
  ICardDataState,
  CardDataFetchCallback
} from './interfaces/ICard.data';

// Legacy interface exports for backward compatibility
export type {
  ICardProps,
  ICardStyleConfig,
  ICardState
} from './interfaces';

// Style exports
export {
  createCardStyles,
  createImageStyles,
  createResponsiveStyles
} from './styles';
