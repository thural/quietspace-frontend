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
export type LoaderVariant = 'spinner' | 'dots' | 'pulse' | 'bars' | 'skeleton' | 'custom';

/**
 * Loader size types
 */
export type LoaderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Loader color types
 */
export type LoaderColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'custom';

/**
 * Base Loader Component Props - Single Responsibility: Loading State Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: loaderVariant, loaderSize, loaderColor, customColor, speed, text, overlay, fullscreen, centered
 */
export interface IBaseLoaderProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Loader variant */
    loaderVariant?: LoaderVariant;

    /** Loader size */
    loaderSize?: LoaderSize;

    /** Loader color theme */
    loaderColor?: LoaderColor;

    /** Custom loader color */
    customColor?: string;

    /** Animation speed in milliseconds */
    speed?: number;

    /** Loading text */
    text?: string;

    /** Whether to show overlay */
    overlay?: boolean;

    /** Whether to show in fullscreen */
    fullscreen?: boolean;

    /** Whether loader should be centered */
    centered?: boolean;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
