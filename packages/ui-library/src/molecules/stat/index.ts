/**
 * Stat Components Export
 * 
 * Revolutionary atomic architecture with generalized interfaces
 * for maximum code reuse and perfect SOLID + DRY compliance.
 */

// Stat Item Components - Atomic Architecture
export { default as StatItem } from './StatItem';
export type {
    IStatItemProps,
    StatItemVariant,
    IBaseStatItemProps,
    IInteractiveStatItemProps,
    ITrendStatItemProps,
    IMetadataStatItemProps
} from './StatItem';

// Stat Group Components - Atomic Architecture
export { default as StatGroup } from './StatGroup';
export type {
    StatGroupLayout,
    IStatConfig,
    IStatGroupProps
} from './StatGroup';

// Stat Group Atomic Interfaces
export type {
    IBaseStatGroupProps,
    IGridStatGroupProps,
    IInteractiveStatGroupProps,
    IAnimatedStatGroupProps
} from './StatGroup/interfaces';

// Generalized component patterns - REUSED from shared location
export type {
    IThemedComponentProps,
    IDisplayConfig,
    IGridConfig,
    IClickInteractionConfig,
    IAnimationConfig,
    IEventHandlers,
    ComponentVariant,
    ComponentSize,
    ComponentSpacing
} from '../../shared/interfaces/component-patterns';
