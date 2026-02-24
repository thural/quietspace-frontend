/**
 * Badge Component Interfaces
 * 
 * Defines interfaces for the Badge component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode } from 'react';
import { BaseComponentProps } from '../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Badge variant type
 */
export type BadgeVariant = 'filled' | 'outline' | 'light';

/**
 * Badge size type
 */
export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Badge component props interface
 */
export interface IBadgeProps extends Omit<BaseComponentProps, 'theme'> {
    /** Badge content */
    children: ReactNode;
    /** Badge variant for different styles */
    variant?: BadgeVariant;
    /** Badge color from theme palette */
    color?: string;
    /** Badge size */
    size?: BadgeSize;
    /** Left section content */
    leftSection?: ReactNode;
    /** Right section content */
    rightSection?: ReactNode;
    /** Theme object (required for enterprise consistency) */
    theme: ThemeTokens;
}

/**
 * Badge style configuration interface
 */
export interface IBadgeStyleConfig {
    variant: BadgeVariant;
    size: BadgeSize;
    color?: string;
    badgeColor: string;
}

export default IBadgeProps;
