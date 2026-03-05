/**
 * Stat Item Component Interfaces
 * 
 * Enterprise-grade interfaces for the StatItem molecule that provides
 * consistent stat display patterns across the UI library.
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
    | 'profile';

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
    
    /** Custom value formatting function */
    formatValue?: (value: number | string) => string;
    
    /** Whether to show zero values */
    showZeros?: boolean;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Whether the stat should be highlighted */
    highlighted?: boolean;
    
    /** Accessibility label */
    ariaLabel?: string;
}
