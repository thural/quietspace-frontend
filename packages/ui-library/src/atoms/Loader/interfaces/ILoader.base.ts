/**
 * Base Loader Component Interface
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
 * Loader variant types
 */
export type LoaderVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Loader size types
 */
export type LoaderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Loader type types
 */
export type LoaderType = 'spinner' | 'dots' | 'bars' | 'pulse' | 'wave' | 'cube' | 'circle' | 'ball' | 'ring' | 'hourglass' | 'progress';

/**
 * Loader speed types
 */
export type LoaderSpeed = 'slow' | 'normal' | 'fast';

/**
 * Base Loader Component Props - Single Responsibility: Loader Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: loading, loaderType, loaderSize, loaderVariant, speed, spinning, percent, strokeWidth
 */
export interface IBaseLoaderProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Whether loader is active/visible */
    loading?: boolean;

    /** Loader type/animation style */
    loaderType?: LoaderType;

    /** Loader size */
    loaderSize?: LoaderSize;

    /** Loader variant for visual styling */
    loaderVariant?: LoaderVariant;

    /** Loader animation speed */
    speed?: LoaderSpeed;

    /** Whether spinner is spinning */
    spinning?: boolean;

    /** Progress percentage (for progress loaders) */
    percent?: number;

    /** Stroke width for circular loaders */
    strokeWidth?: number;

    /** Whether to show loader tip */
    tip?: ReactNode;

    /** Whether to show loader indicator */
    indicator?: ReactNode;

    /** Whether loader is fullscreen */
    fullscreen?: boolean;

    /** Whether loader is inline */
    inline?: boolean;

    /** Whether to show loader background */
    background?: boolean;

    /** Background color */
    backgroundColor?: string;

    /** Loader color */
    color?: string;

    /** Whether to show progress text */
    showProgress?: boolean;

    /** Whether to show percentage */
    showPercentage?: boolean;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
