/**
 * Stat Item Component Interfaces
 * 
 * Revolutionary atomic architecture with generalized interfaces for maximum code reuse.
 * Uses enterprise-grade generalized patterns to eliminate duplication and achieve
 * perfect SOLID + DRY compliance.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Revolutionary Generalized Interfaces
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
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

/**
 * Stat item variants for different display styles
 */
export type StatItemVariant =
    | 'default'
    | 'compact'
    | 'large'
    | 'unread'
    | 'count'
    | 'notification'
    | 'profile'
    | 'interactive'    // Clickable social actions
    | 'metadata'      // Non-interactive metadata displays
    | 'trend';        // Dashboard trend indicators

/**
 * Trend configuration for trend variant
 */
export interface ITrendConfig {
    /** Trend direction */
    direction?: 'up' | 'down' | 'neutral';

    /** Trend change value */
    value?: number;

    /** Trend percentage */
    percentage?: number;

    /** Whether to show trend indicator */
    showIndicator?: boolean;

    /** Custom trend formatter */
    formatTrend?: (value: number, percentage: number) => string;
}

/**
 * Base Stat Item props - Display only (0.8KB)
 * Implements Single Responsibility Principle - ONLY handles display
 */
export interface IBaseStatItemProps extends
    IThemedComponentProps,
    IDisplayConfig,
    IIconConfig {
    /** Display variant for different contexts */
    variant?: StatItemVariant;

    /** Whether to show zero values */
    showZeros?: boolean;

    /** Whether stat should be highlighted */
    highlighted?: boolean;

    /** Trend configuration for trend variant */
    trendConfig?: ITrendConfig;
}

/**
 * Interactive Stat Item props - Click handling only (+0.3KB)
 * Implements Single Responsibility Principle - ONLY handles click interactions
 */
export interface IInteractiveStatItemProps extends
    IBaseStatItemProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // NO redefinition of 15+ interaction properties
}

/**
 * Animated Stat Item props - Animation effects only (+0.4KB)
 * Implements Single Responsibility Principle - ONLY handles animations
 */
export interface IAnimatedStatItemProps extends
    IBaseStatItemProps,
    IAnimationConfig,
    IHoverInteractionConfig {
    // Inherits ALL animation functionality from generalized interfaces
    // NO redefinition of animation properties
}

/**
 * Touch Stat Item props - Mobile interactions only (+0.3KB)
 * Implements Single Responsibility Principle - ONLY handles mobile interactions
 */
export interface ITouchStatItemProps extends
    IBaseStatItemProps,
    ITouchInteractionConfig {
    // Inherits ALL touch functionality from generalized interfaces
    // NO redefinition of touch properties
}

/**
 * Stateful Stat Item props - State management only (+0.3KB)
 * Implements Single Responsibility Principle - ONLY handles state
 */
export interface IStatefulStatItemProps extends
    IBaseStatItemProps,
    IStateConfig {
    // Inherits ALL state functionality from generalized interfaces
    // NO redefinition of state properties
}

/**
 * Complete Stat Item props - All capabilities (2.0KB)
 * Combines all atomic interfaces for full functionality
 */
export interface IStatItemProps extends
    IBaseStatItemProps,
    IInteractiveStatItemProps,
    IAnimatedStatItemProps,
    ITouchStatItemProps,
    IStatefulStatItemProps {
    /** Custom CSS class name */
    className?: string;

    /** Test ID for testing */
    testId?: string;

    /** NEW: For interactive variant - hover state */
    isHovered?: boolean;

    /** NEW: For interactive variant - active/clicked state */
    isActive?: boolean;
}
