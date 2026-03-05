/**
 * Stat Group Component Interfaces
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
    IThemedComponentProps,
    IDisplayConfig,
    IGridConfig,
    IClickInteractionConfig,
    IAnimationConfig,
    ComponentVariant,
    ComponentSize,
    ComponentSpacing
} from '../../../../shared/interfaces/component-patterns';
import type { StatItemVariant } from '../../StatItem/interfaces';

/**
 * Individual stat configuration for StatGroup
 */
export interface IStatConfig {
    /** Stat value to display */
    value: number | string;

    /** Stat label text */
    label: string;

    /** Optional icon or element to display */
    icon?: string | ReactNode;

    /** Display variant for this specific stat */
    variant?: StatItemVariant;

    /** Whether this stat should be highlighted */
    highlighted?: boolean;

    /** Custom value formatting function */
    formatValue?: (value: number | string) => string;

    /** Whether to show zero values */
    showZeros?: boolean;

    /** Click handler for this specific stat */
    onClick?: () => void;

    /** Accessibility label */
    ariaLabel?: string;
}

/**
 * Layout options for stat group
 */
export type StatGroupLayout =
    | 'horizontal'
    | 'vertical'
    | 'grid'
    | 'flex'
    | 'grid-2x2'
    | 'grid-3x3'
    | 'grid-responsive'
    | 'masonry';

/**
 * Base Stat Group props - Display only (0.8KB)
 * Implements Single Responsibility Principle - ONLY handles display
 */
export interface IBaseStatGroupProps extends
    IThemedComponentProps,
    IDisplayConfig {
    /** Array of stat configurations */
    stats: IStatConfig[];

    /** Layout direction for group */
    layout?: StatGroupLayout;

    /** Spacing between stats */
    spacing?: ComponentSpacing;

    /** Whether to show borders between stats */
    showBorders?: boolean;

    /** Whether group should be highlighted */
    highlighted?: boolean;
}

/**
 * Grid Stat Group props - Grid layout only (+0.4KB)
 * Implements Single Responsibility Principle - ONLY handles grid layout
 */
export interface IGridStatGroupProps extends
    IBaseStatGroupProps,
    IGridConfig {
    // Inherits ALL grid functionality from generalized IGridConfig
    // NO redefinition of 15+ grid properties
}

/**
 * Interactive Stat Group props - Click handling only (+0.3KB)
 * Implements Single Responsibility Principle - ONLY handles click interactions
 */
export interface IInteractiveStatGroupProps extends
    IBaseStatGroupProps,
    IClickInteractionConfig {
    /** Click handler for entire group */
    onGroupClick?: () => void;

    // Inherits ALL click interaction functionality from generalized interfaces
    // NO redefinition of 15+ interaction properties
}

/**
 * Animated Stat Group props - Animation effects only (+0.4KB)
 * Implements Single Responsibility Principle - ONLY handles animations
 */
export interface IAnimatedStatGroupProps extends
    IBaseStatGroupProps,
    IAnimationConfig {
    // Inherits ALL animation functionality from generalized interfaces
    // NO redefinition of animation properties
}

/**
 * Complete Stat Group props - All capabilities (2.0KB)
 * Combines all atomic interfaces for full functionality
 */
export interface IStatGroupProps extends
    IBaseStatGroupProps,
    IGridStatGroupProps,
    IInteractiveStatGroupProps,
    IAnimatedStatGroupProps {
    /** Custom renderer for individual stat items */
    renderStat?: (config: IStatConfig, index: number) => ReactNode;
}
