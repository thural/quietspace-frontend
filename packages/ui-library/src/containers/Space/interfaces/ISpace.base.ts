/**
 * Base Space Component Interface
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
 * Space direction types
 */
export type SpaceDirection = 'horizontal' | 'vertical' | 'both';

/**
 * Space size types
 */
export type SpaceSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/**
 * Space alignment types
 */
export type SpaceAlignment = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/**
 * Base Space Component Props - Single Responsibility: Spacing Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: spaceDirection, spaceSize, spaceAlignment, wrap, split, divider
 */
export interface IBaseSpaceProps extends 
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Space direction */
    spaceDirection?: SpaceDirection;

    /** Space size */
    spaceSize?: SpaceSize;

    /** Custom space size */
    spaceSizeCustom?: string | number;

    /** Space alignment */
    spaceAlignment?: SpaceAlignment;

    /** Whether items should wrap */
    wrap?: boolean;

    /** Whether to show divider between items */
    split?: boolean;

    /** Divider component or element */
    divider?: ReactNode;

    /** Container size */
    containerSize?: ComponentSize;

    /** Responsive breakpoints */
    responsive?: {
        xs?: Partial<IBaseSpaceProps>;
        sm?: Partial<IBaseSpaceProps>;
        md?: Partial<IBaseSpaceProps>;
        lg?: Partial<IBaseSpaceProps>;
        xl?: Partial<IBaseSpaceProps>;
    };

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
