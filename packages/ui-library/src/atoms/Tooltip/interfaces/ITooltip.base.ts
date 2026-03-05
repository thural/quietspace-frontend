/**
 * Base Tooltip Component Interface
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
 * Tooltip placement types
 */
export type TooltipPlacement = 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'left-top' | 'left-bottom' | 'right' | 'right-top' | 'right-bottom';

/**
 * Tooltip trigger types
 */
export type TooltipTrigger = 'hover' | 'click' | 'focus' | 'context-menu' | 'manual';

/**
 * Tooltip variant types
 */
export type TooltipVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Tooltip size types
 */
export type TooltipSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Tooltip arrow types
 */
export type TooltipArrow = boolean | { scale?: number; offset?: number };

/**
 * Base Tooltip Component Props - Single Responsibility: Tooltip Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: title, placement, trigger, variant, size, arrow, visible, disabled, delay
 */
export interface IBaseTooltipProps extends 
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Tooltip title/content */
    title: ReactNode;

    /** Tooltip placement */
    placement?: TooltipPlacement;

    /** Tooltip trigger mechanism */
    trigger?: TooltipTrigger;

    /** Tooltip variant for visual styling */
    variant?: TooltipVariant;

    /** Tooltip size */
    size?: TooltipSize;

    /** Tooltip arrow configuration */
    arrow?: TooltipArrow;

    /** Whether tooltip is visible */
    visible?: boolean;

    /** Whether tooltip is disabled */
    disabled?: boolean;

    /** Show delay in milliseconds */
    showDelay?: number;

    /** Hide delay in milliseconds */
    hideDelay?: number;

    /** Mouse enter delay in milliseconds */
    mouseEnterDelay?: number;

    /** Mouse leave delay in milliseconds */
    mouseLeaveDelay?: number;

    /** Whether to show tooltip on mobile */
    mobile?: boolean;

    /** Whether to destroy tooltip on hide */
    destroyTooltipOnHide?: boolean;

    /** Whether to align tooltip center */
    alignCenter?: boolean;

    /** Tooltip offset */
    offset?: [number, number];

    /** Tooltip z-index */
    zIndex?: number;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
