/**
 * Unified Loader Component Interfaces
 * 
 * Consolidates interfaces from all three loader implementations
 * to provide comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode, RefObject } from 'react';
import { BaseComponentProps } from '../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Loader variant type
 */
export type LoaderVariant = 'spinner' | 'dots' | 'bars' | 'skeleton';

/**
 * Loader type for different animation styles
 */
export type LoaderType = 'spinner' | 'dots' | 'bars';

/**
 * Border width options
 */
export type BorderWidth = 'thin' | 'normal' | 'thick';

/**
 * Color options for semantic colors
 */
export type LoaderColor = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';

/**
 * Unified Loader component props interface
 * Combines features from all three implementations
 */
export interface ILoaderProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    /** Loader size */
    size?: string | number | ComponentSize;
    /** Loader color */
    color?: string | LoaderColor;
    /** Loader variant (deprecated, use type instead) */
    variant?: ComponentSize;
    /** Loader type for animation style */
    type?: LoaderType;
    /** Border width for spinner type */
    borderWidth?: string | BorderWidth;
    /** Ref for DOM access */
    ref?: RefObject<HTMLDivElement>;
    /** Unique identifier */
    id?: string;
    /** Theme object for token access */
    theme?: ThemeTokens;
    /** Custom size value */
    customSize?: string;
    /** Custom color value */
    customColor?: string;
    /** Show/hide loader */
    visible?: boolean;
}

/**
 * Loader component state interface
 */
export interface ILoaderState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

export default ILoaderProps;
