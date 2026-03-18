/**
 * Base Grid Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Grid column span types (1-12 columns)
 */
export type GridColumnSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * Grid responsive breakpoint types
 */
export type GridBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/**
 * Grid gap sizes
 */
export type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/**
 * Grid alignment types
 */
export type GridAlignment = 'start' | 'center' | 'end' | 'stretch';

/**
 * Grid justification types
 */
export type GridJustification = 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';

/**
 * Grid direction types
 */
export type GridDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';

/**
 * Grid wrap types
 */
export type GridWrap = 'nowrap' | 'wrap' | 'wrap-reverse';

/**
 * Responsive column configuration
 */
export interface GridResponsiveColumns {
    xs?: GridColumnSpan;
    sm?: GridColumnSpan;
    md?: GridColumnSpan;
    lg?: GridColumnSpan;
    xl?: GridColumnSpan;
    xxl?: GridColumnSpan;
}

/**
 * Base Grid Component Props - Single Responsibility: Grid Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 */
export interface IBaseGridProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, description, placeholder, showLabel, showDescription, formatValue
    // Inherits ALL display functionality from generalized interfaces

    // Component-specific properties
    /** Number of columns (1-12) */
    columns?: GridColumnSpan;

    /** Responsive column configuration */
    responsive?: GridResponsiveColumns;

    /** Gap between Grid items */
    gap?: GridGap;

    /** Horizontal alignment */
    align?: GridAlignment;

    /** Vertical alignment */
    justify?: GridJustification;

    /** Grid direction */
    direction?: GridDirection;

    /** Grid wrapping behavior */
    wrap?: GridWrap;

    /** Minimum height of Grid items */
    minItemHeight?: string;

    /** Maximum width of grid container */
    maxWidth?: string;

    /** Whether to use full width */
    fullWidth?: boolean;
}
