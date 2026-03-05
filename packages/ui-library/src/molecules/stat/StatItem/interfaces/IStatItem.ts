/**
 * Stat Item Component Interfaces
 * 
 * Enterprise-grade interfaces for StatItem molecule that provides
 * consistent stat display patterns across UI library.
 * Eliminates duplicate stat rendering implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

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
    | 'interactive'    // NEW: Clickable social actions
    | 'metadata'      // NEW: Non-interactive metadata displays
    | 'trend';        // NEW: Dashboard trend indicators

/**
 * Enhanced interaction configuration for interactive stats
 */
export interface IStatItemInteractionConfig {
    /** Hover animation type */
    hoverAnimation?: 'scale' | 'lift' | 'glow' | 'none';

    /** Click animation type */
    clickAnimation?: 'pulse' | 'bounce' | 'shrink' | 'none';

    /** Loading state for async interactions */
    isLoading?: boolean;

    /** Disabled state */
    disabled?: boolean;

    /** Tooltip text on hover */
    tooltip?: string;

    /** Keyboard shortcut */
    keyboardShortcut?: string;

    /** Long press handler for mobile */
    onLongPress?: () => void;

    /** Double click handler */
    onDoubleClick?: () => void;

    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;

    /** Hover enter handler */
    onHoverEnter?: () => void;

    /** Hover leave handler */
    onHoverLeave?: () => void;

    /** Focus handler */
    onFocus?: () => void;

    /** Blur handler */
    onBlur?: () => void;

    /** Touch start handler (mobile) */
    onTouchStart?: (event: TouchEvent) => void;

    /** Touch end handler (mobile) */
    onTouchEnd?: (event: TouchEvent) => void;
}

/**
 * Animation configuration for stat interactions
 */
export interface IStatItemAnimationConfig {
    /** Duration in milliseconds */
    duration?: number;

    /** Easing function */
    easing?: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';

    /** Scale factor for hover animations */
    hoverScale?: number;

    /** Lift height in pixels for hover animations */
    liftHeight?: number;

    /** Glow color for hover animations */
    glowColor?: string;

    /** Pulse scale for click animations */
    pulseScale?: number;

    /** Bounce height in pixels */
    bounceHeight?: number;
}

/**
 * Props for StatItem component
 */
export interface IStatItemProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Stat value to display */
    value: number | string;

    /** Stat label text */
    label: string;

    /** Optional icon or element to display */
    icon?: string | ReactNode;

    /** Display variant for different contexts */
    variant?: StatItemVariant;

    /** Custom CSS class name */
    className?: string;

    /** Click handler for interactive stats */
    onClick?: () => void;

    /** Enhanced interaction configuration */
    interactionConfig?: IStatItemInteractionConfig;

    /** Animation configuration for interactions */
    animationConfig?: IStatItemAnimationConfig;

    /** Custom value formatting function */
    formatValue?: (value: number | string) => string;

    /** Whether to show zero values */
    showZeros?: boolean;

    /** Test ID for testing */
    testId?: string;

    /** Whether stat should be highlighted */
    highlighted?: boolean;

    /** Accessibility label */
    ariaLabel?: string;

    /** NEW: For interactive variant - hover state */
    isHovered?: boolean;

    /** NEW: For interactive variant - active/clicked state */
    isActive?: boolean;

    /** NEW: For trend variant - trend direction */
    trend?: 'up' | 'down' | 'neutral';

    /** NEW: For trend variant - trend change value */
    trendValue?: number;

    /** NEW: For trend variant - trend percentage */
    trendPercentage?: number;
}
