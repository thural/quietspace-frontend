/**
 * Unified Progress Component Interfaces
 * 
 * Consolidates interfaces from both Progress implementations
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
 * Progress variant type
 */
export type ProgressVariant = 'default' | 'striped' | 'animated';

/**
 * Unified Progress component props interface
 * Combines features from both implementations
 */
export interface IProgressProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    /** Current progress value (0-100) */
    value?: number;
    /** Maximum progress value */
    max?: number;
    /** Progress size */
    size?: string | number | ComponentSize;
    /** Progress variant */
    variant?: ProgressVariant;
    /** Enable striped animation */
    striped?: boolean;
    /** Enable continuous animation */
    animated?: boolean;
    /** Ref for DOM access */
    ref?: RefObject<HTMLDivElement>;
    /** Unique identifier */
    id?: string;
    /** Theme object for token access */
    theme?: ThemeTokens;
}

/**
 * Progress component state interface
 */
export interface IProgressState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

export default IProgressProps;
