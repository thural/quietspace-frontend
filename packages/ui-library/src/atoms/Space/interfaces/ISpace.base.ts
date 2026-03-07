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
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Space size types
 */
export type SpaceSize = number | string;

/**
 * Space direction types
 */
export type SpaceDirection = 'horizontal' | 'vertical' | 'both';

/**
 * Space alignment types
 */
export type SpaceAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/**
 * Space justification types
 */
export type SpaceJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/**
 * Base Space Component Props - Single Responsibility: Space Layout Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: size, direction, wrap, align, justify, split
 */
export interface IBaseSpaceProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, description, placeholder, showLabel, showDescription, formatValue
    // Inherits ALL display functionality from generalized interfaces

    // Component-specific properties
    /** Space size */
    spaceSize?: SpaceSize;

    /** Space direction */
    direction?: SpaceDirection;

    /** Space wrap */
    wrap?: boolean;

    /** Space align */
    align?: SpaceAlign;

    /** Space justify */
    justify?: SpaceJustify;

    /** Space split */
    split?: ReactNode;
}
