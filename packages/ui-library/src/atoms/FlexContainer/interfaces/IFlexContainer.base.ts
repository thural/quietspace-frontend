/**
 * Base FlexContainer Component Interface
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
    IDisplayConfig,
    ILayoutConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Flex direction types
 */
export type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';

/**
 * Flex wrap types
 */
export type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';

/**
 * Flex justify types
 */
export type FlexJustify = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';

/**
 * Flex align types
 */
export type FlexAlign = 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';

/**
 * Flex align self types
 */
export type FlexAlignSelf = 'auto' | 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';

/**
 * Spacing size types
 */
export type SpacingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;

/**
 * Base FlexContainer Component Props - Single Responsibility: Flex Layout Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 * - ILayoutConfig: gap, padding, margin, minHeight, maxHeight, containerClassName
 * - Component-specific: direction, wrap, justify, align, inline, flexGrow, flexShrink, flexBasis, alignSelf, order
 */
export interface IBaseFlexContainerProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, description, placeholder, showLabel, showDescription, formatValue
    ILayoutConfig {            // gap, padding, margin, minHeight, maxHeight, containerClassName
    // Inherits ALL display and layout functionality from generalized interfaces

    // Component-specific properties
    /** Flex direction */
    direction?: FlexDirection;

    /** Flex wrap behavior */
    flexWrap?: FlexWrap;

    /** Main axis alignment */
    flexJustify?: FlexJustify;

    /** Cross axis alignment */
    flexAlign?: FlexAlign;

    /** Inline flex display */
    inline?: boolean;

    /** Flex grow factor */
    flexGrow?: number;

    /** Flex shrink factor */
    flexShrink?: number;

    /** Flex basis */
    flexBasis?: string | number;

    /** Align self */
    alignSelf?: FlexAlignSelf;

    /** Order */
    order?: number;
}
