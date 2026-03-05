/**
 * Stat Group Interfaces Export
 * 
 * Revolutionary atomic architecture with generalized interfaces
 * for maximum code reuse and perfect SOLID + DRY compliance.
 */

// Core interfaces
export type { StatGroupLayout, IStatConfig } from './IStatGroup';

// Atomic interfaces - Single Responsibility Principle
export type { IBaseStatGroupProps } from './IStatGroup';
export type { IGridStatGroupProps } from './IStatGroup';
export type { IInteractiveStatGroupProps } from './IStatGroup';
export type { IAnimatedStatGroupProps } from './IStatGroup';

// Complete interface
export type { IStatGroupProps } from './IStatGroup';

// Generalized component patterns - REUSED from shared location
export type {
    IThemedComponentProps,
    IDisplayConfig,
    IGridConfig,
    IClickInteractionConfig,
    IAnimationConfig,
    ComponentVariant,
    ComponentSize,
    ComponentSpacing
} from '../../../../shared/interfaces/component-patterns';
