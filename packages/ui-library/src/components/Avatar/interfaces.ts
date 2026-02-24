/**
 * Unified Avatar Component Interfaces
 * 
 * Consolidates interfaces from both Avatar implementations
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
 * Avatar variant type
 */
export type AvatarVariant = 'circle' | 'square' | 'rounded';

/**
 * Unified Avatar component props interface
 * Combines features from both implementations
 */
export interface IAvatarProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    /** Image source URL */
    src?: string;
    /** Alt text for accessibility */
    alt?: string;
    /** Avatar size */
    size?: string | number | ComponentSize;
    /** Border radius customization */
    radius?: string;
    /** Background color for placeholder */
    color?: string;
    /** Avatar shape variant */
    variant?: AvatarVariant;
    /** Children to display as fallback */
    children?: ReactNode;
    /** Ref for DOM access */
    ref?: RefObject<HTMLDivElement>;
    /** Unique identifier */
    id?: string;
    /** Theme object for token access (required for enterprise consistency) */
    theme: ThemeTokens;
    /** Enable hover effects */
    hover?: boolean;
    /** Enable click handler */
    clickable?: boolean;
    /** Custom click handler */
    onClick?: (event: React.MouseEvent) => void;
    /** Error handler for image loading failures */
    onError?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
    /** Error state for image loading */
    hasError?: boolean;
}

export default IAvatarProps;
