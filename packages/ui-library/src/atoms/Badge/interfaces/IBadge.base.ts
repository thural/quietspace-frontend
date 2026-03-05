/**
 * Base Badge Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Badge variant types
 */
export type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Badge size types
 */
export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Badge position types
 */
export type BadgePosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

/**
 * Base Badge Component Props - Single Responsibility: Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: badgeVariant, badgeSize, count, maxCount, showZero, dot, position, color, backgroundColor
 */
export interface IBaseBadgeProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Badge variant for visual styling */
    badgeVariant?: BadgeVariant;

    /** Badge size */
    badgeSize?: BadgeSize;

    /** Badge count/number */
    count?: number;

    /** Maximum count to display (e.g., 99+) */
    maxCount?: number;

    /** Whether to show zero count */
    showZero?: boolean;

    /** Whether to show as dot (no count) */
    dot?: boolean;

    /** Badge position when used as indicator */
    position?: BadgePosition;

    /** Custom badge color */
    color?: string;

    /** Custom background color */
    backgroundColor?: string;

    /** Whether badge is positioned absolutely */
    absolute?: boolean;

    /** Whether to show border */
    bordered?: boolean;

    /** Mouse enter handler */
    onMouseEnter?: (event: React.MouseEvent<HTMLSpanElement>) => void;

    /** Mouse leave handler */
    onMouseLeave?: (event: React.MouseEvent<HTMLSpanElement>) => void;

    /** Hover enter handler (from event handlers) */
    onHoverEnter?: () => void;

    /** Hover leave handler (from event handlers) */
    onHoverLeave?: () => void;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
