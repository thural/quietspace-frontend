/**
 * Base Loader Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IAccessibilityConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Loader variant types
 */
export type LoaderVariant = 'spinner' | 'dots' | 'bars' | 'pulse' | 'wave' | 'progress';

/**
 * Loader speed types
 */
export type LoaderSpeed = 'slow' | 'normal' | 'fast';

/**
 * Base Loader Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - Component-specific: All loader display properties
 */
export interface IBaseLoaderProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IAccessibilityConfig {     // ariaLabel, ariaDescribedBy, role, tabIndex
    /** Loader variant for different animation types */
    loaderType?: LoaderVariant;

    /** Loader size using standardized ComponentSize */
    loaderSize?: ComponentSize;

    /** Loader variant for visual styling */
    loaderVariant?: string;

    /** Animation speed */
    speed?: LoaderSpeed;

    /** Custom loader color */
    color?: string;

    /** Border width for spinner type */
    strokeWidth?: number;

    /** Progress percentage for progress loader */
    percent?: number;

    /** Whether to show progress text */
    showProgress?: boolean;

    /** Whether to show percentage */
    showPercentage?: boolean;

    /** Loader tip text */
    tip?: React.ReactNode;

    /** Loader indicator content */
    indicator?: React.ReactNode;

    /** Whether loader is spinning */
    spinning?: boolean;

    /** Whether loader is fullscreen */
    fullscreen?: boolean;

    /** Whether loader is inline */
    inline?: boolean;

    /** Whether loader has background */
    background?: boolean;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
