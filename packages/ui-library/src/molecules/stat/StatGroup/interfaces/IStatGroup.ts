/**
 * Stat Group Component Interfaces
 * 
 * Enterprise-grade interfaces for StatGroup molecule that provides
 * consistent stat group display patterns across UI library.
 * Eliminates duplicate stat group rendering implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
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
 * Grid configuration for advanced grid layouts
 */
export interface IStatGroupGridConfig {
    /** Number of columns in the grid */
    columns?: number | string;

    /** Minimum column width for responsive grid */
    minColumnWidth?: number;

    /** Maximum number of columns */
    maxColumns?: number;

    /** Gap between grid items */
    gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';

    /** Grid auto-fit behavior */
    autoFit?: boolean;

    /** Grid template areas for complex layouts */
    templateAreas?: string[];

    /** Responsive breakpoints */
    responsive?: {
        sm?: Partial<IStatGroupGridConfig>;
        md?: Partial<IStatGroupGridConfig>;
        lg?: Partial<IStatGroupGridConfig>;
        xl?: Partial<IStatGroupGridConfig>;
    };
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
 * Props for StatGroup component
 */
export interface IStatGroupProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Array of stat configurations */
    stats: IStatConfig[];

    /** Layout direction for group */
    layout?: StatGroupLayout;

    /** Advanced grid configuration for grid layouts */
    gridConfig?: IStatGroupGridConfig;

    /** Custom CSS class name */
    className?: string;

    /** Spacing between stats */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';

    /** Whether to show borders between stats */
    showBorders?: boolean;

    /** Test ID for testing */
    testId?: string;

    /** Custom renderer for individual stat items */
    renderStat?: (config: IStatConfig, index: number) => ReactNode;

    /** Click handler for entire group */
    onGroupClick?: () => void;

    /** Whether group should be highlighted */
    highlighted?: boolean;

    /** Accessibility label for group */
    ariaLabel?: string;
}
