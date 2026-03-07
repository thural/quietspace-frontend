/**
 * Interactive FlexContainer Component Interface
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
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseFlexContainerProps, FlexDirection, FlexAlign } from './IFlexContainer.base';

/**
 * Interactive FlexContainer Component Props - Single Responsibility: Interactive Flex Layout
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseFlexContainerProps with interaction capabilities
 * - IBaseFlexContainerProps: All display functionality including flex properties
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onFlexResize, onLayoutChange, onDirectionChange, onAlignChange
 */
export interface IInteractiveFlexContainerProps extends
    IBaseFlexContainerProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseFlexContainerProps (including onClick)

    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;

    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;

    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Key down handler */
    onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;

    /** Key up handler */
    onKeyUp?: (event: React.KeyboardEvent<HTMLDivElement>) => void;

    /** Touch start handler */
    onTouchStart?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Touch end handler */
    onTouchEnd?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Touch move handler */
    onTouchMove?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Long press handler */
    onLongPress?: () => void;

    /** Scroll handler */
    onScroll?: (event: React.UIEvent<HTMLDivElement>) => void;

    /** Resize handler */
    onResize?: (event: React.UIEvent<HTMLDivElement>) => void;

    // Component-specific event handlers
    /** Flex container resize handler */
    onFlexResize?: (dimensions: { width: number; height: number }) => void;

    /** Layout change handler */
    onLayoutChange?: (layout: {
        direction: FlexDirection;
        align: FlexAlign;
        gap?: string;
        padding?: string;
        margin?: string;
    }) => void;

    /** Direction change handler */
    onDirectionChange?: (direction: FlexDirection) => void;

    /** Align change handler */
    onAlignChange?: (align: FlexAlign) => void;

    /** Children change handler */
    onChildrenChange?: (children: ReactNode) => void;

    /** Overflow handler */
    onOverflow?: (isOverflowing: boolean, overflowInfo: {
        horizontal: boolean;
        vertical: boolean;
    }) => void;
}
