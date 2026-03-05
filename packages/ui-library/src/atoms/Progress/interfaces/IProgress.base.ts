/**
 * Base Progress Component Interface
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
 * Progress variant types
 */
export type ProgressVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/**
 * Progress size types
 */
export type ProgressSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Progress type types
 */
export type ProgressType = 'line' | 'circle' | 'dashboard' | 'semicircle' | 'gradient' | 'steps';

/**
 * Progress status types
 */
export type ProgressStatus = 'normal' | 'exception' | 'active' | 'success';

/**
 * Progress shape types
 */
export type ProgressShape = 'square' | 'round';

/**
 * Base Progress Component Props - Single Responsibility: Progress Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: percent, status, type, size, variant, shape, strokeWidth, trailColor, strokeColor
 */
export interface IBaseProgressProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Progress percentage (0-100) */
    percent?: number;

    /** Progress status */
    status?: ProgressStatus;

    /** Progress type/shape */
    type?: ProgressType;

    /** Progress size */
    size?: ProgressSize;

    /** Progress variant for visual styling */
    variant?: ProgressVariant;

    /** Progress shape (for line type) */
    shape?: ProgressShape;

    /** Stroke width for circular progress */
    strokeWidth?: number;

    /** Trail color for progress background */
    trailColor?: string;

    /** Stroke color for progress */
    strokeColor?: string | string[];

    /** Whether to show progress text */
    showInfo?: boolean;

    /** Whether to show progress percent */
    showPercent?: boolean;

    /** Whether to show progress label */
    showLabel?: boolean;

    /** Progress text format function */
    format?: (percent?: number, successPercent?: number) => ReactNode;

    /** Success percentage */
    successPercent?: number;

    /** Gap between segments (for steps type) */
    gap?: number;

    /** Gap position (for steps type) */
    gapPosition?: 'top' | 'bottom' | 'left' | 'right';

    /** Whether progress is striped */
    striped?: boolean;

    /** Whether striped progress is animated */
    stripedAnimated?: boolean;

    /** Whether progress is indeterminate */
    indeterminate?: boolean;

    /** Whether to show success icon */
    successIcon?: ReactNode;

    /** Whether to show error icon */
    errorIcon?: ReactNode;

    /** Whether to show active icon */
    activeIcon?: ReactNode;

    /** Progress width */
    width?: number | string;

    /** Progress height */
    height?: number | string;

    /** Progress steps count (for steps type) */
    steps?: number;

    /** Current step (for steps type) */
    currentStep?: number;

    /** Whether to show step indicators */
    showStepIndicators?: boolean;

    /** Whether to show step labels */
    showStepLabels?: boolean;

    /** Step labels array */
    stepLabels?: string[];

    /** Progress direction */
    direction?: 'horizontal' | 'vertical';

    /** Progress alignment */
    align?: 'start' | 'center' | 'end';

    /** Whether progress is reversed */
    reverse?: boolean;

    /** Progress animation duration in milliseconds */
    animationDuration?: number;

    /** Whether to use CSS animations */
    useCSSAnimation?: boolean;

    /** Whether to use SVG animations */
    useSVGAnimation?: boolean;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
