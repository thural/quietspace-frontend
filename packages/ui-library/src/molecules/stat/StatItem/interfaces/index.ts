/**
 * Stat Item Interfaces Export
 * 
 * Revolutionary atomic architecture with generalized interfaces
 * for maximum code reuse and perfect SOLID + DRY compliance.
 */

// Core interfaces
export type { StatItemVariant } from './IStatItem';
export type { ITrendConfig } from './IStatItem';

// Atomic interfaces - Single Responsibility Principle
export type { IBaseStatItemProps } from './IStatItem';
export type { IInteractiveStatItemProps } from './IStatItem';
export type { IAnimatedStatItemProps } from './IStatItem';
export type { ITouchStatItemProps } from './IStatItem';
export type { IStatefulStatItemProps } from './IStatItem';

// Complete interface
export type { IStatItemProps } from './IStatItem';

// Generalized component patterns - REUSED from shared location
export type {
    ComponentVariant,
    ComponentSize,
    ComponentSpacing,
    ComponentAnimation,
    ComponentInteraction,
    IBaseComponentProps,
    IThemedComponentProps,
    IDisplayComponentProps,
    IIconConfig,
    IDisplayConfig,
    IInteractionConfig,
    IAnimationConfig,
    IEventHandlers,
    IClickInteractionConfig,
    IHoverInteractionConfig,
    ITouchInteractionConfig,
    IStateConfig,
} from '../../../../shared/interfaces/component-patterns';
