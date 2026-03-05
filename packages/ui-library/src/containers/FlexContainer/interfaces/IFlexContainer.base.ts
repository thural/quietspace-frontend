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
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type { 
    IDisplayConfig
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
 * Justify content types
 */
export type JustifyContent = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';

/**
 * Align items types
 */
export type AlignItems = 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';

/**
 * Align content types
 */
export type AlignContent = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'stretch';

/**
 * Base FlexContainer Component Props - Single Responsibility: Layout Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: flexDirection, flexWrap, justifyContent, alignItems, alignContent, gap, rowGap, columnGap, flexGrow, flexShrink, flexBasis, alignSelf, order
 */
export interface IBaseFlexContainerProps extends 
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Flex direction */
    flexDirection?: FlexDirection;

    /** Flex wrap behavior */
    flexWrap?: FlexWrap;

    /** Main axis alignment */
    justifyContent?: JustifyContent;

    /** Cross axis alignment */
    alignItems?: AlignItems;

    /** Multi-line alignment */
    alignContent?: AlignContent;

    /** Gap between items */
    gap?: string | number;

    /** Row gap */
    rowGap?: string | number;

    /** Column gap */
    columnGap?: string | number;

    /** Flex grow factor */
    flexGrow?: number;

    /** Flex shrink factor */
    flexShrink?: number;

    /** Flex basis */
    flexBasis?: string | number;

    /** Individual item alignment */
    alignSelf?: 'auto' | 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';

    /** Order in flex container */
    order?: number;

    /** Container size */
    containerSize?: ComponentSize;

    /** Responsive breakpoints */
    responsive?: {
        xs?: Partial<IBaseFlexContainerProps>;
        sm?: Partial<IBaseFlexContainerProps>;
        md?: Partial<IBaseFlexContainerProps>;
        lg?: Partial<IBaseFlexContainerProps>;
        xl?: Partial<IBaseFlexContainerProps>;
    };

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
