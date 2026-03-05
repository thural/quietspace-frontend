/**
 * Interactive Space Component Interface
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
import type { IBaseSpaceProps } from './ISpace.base';

/**
 * Interactive Space Component Props - Single Responsibility: Interactive Spacing Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseSpaceProps with interaction capabilities
 * - IBaseSpaceProps: All spacing functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onSpaceChange, onItemHover, onItemLeave, onResize, onLayoutChange
 */
export interface IInteractiveSpaceProps extends
    IBaseSpaceProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL spacing functionality from IBaseSpaceProps (including onClick)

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

    /** Touch start handler (mobile) */
    onTouchStart?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Touch end handler (mobile) */
    onTouchEnd?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Touch move handler (mobile) */
    onTouchMove?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Long press handler for mobile */
    onLongPress?: () => void;

    /** Scroll handler */
    onScroll?: (event: React.UIEvent<HTMLDivElement>) => void;

    /** Resize handler */
    onResize?: (event: UIEvent) => void;

    // Component-specific extensions
    /** Space change handler */
    onSpaceChange?: (space: {
        direction?: string;
        size?: string;
        alignment?: string;
        itemCount?: number;
    }) => void;

    /** Item hover handler */
    onItemHover?: (item: ReactNode, index: number) => void;

    /** Item leave handler */
    onItemLeave?: (item: ReactNode, index: number) => void;

    /** Space resize handler */
    onSpaceResize?: (dimensions: {
        width: number;
        height: number;
    }) => void;

    /** Layout change handler */
    onLayoutChange?: (layout: {
        itemCount: number;
        direction: string;
        wrapped: boolean;
    }) => void;

    /** Whether space is interactive */
    interactive?: boolean;

    /** Whether space is hoverable */
    hoverable?: boolean;

    /** Whether space is clickable */
    clickable?: boolean;

    /** Whether space is focusable */
    focusable?: boolean;

    /** Whether space is keyboard navigable */
    keyboardNavigable?: boolean;

    /** Keyboard step */
    keyboardStep?: number;

    /** Whether to show keyboard hint */
    showKeyboardHint?: boolean;

    /** Keyboard hint text */
    keyboardHint?: string;

    /** Whether space is accessible */
    accessible?: boolean;

    /** Accessibility label */
    accessibilityLabel?: string;

    /** Accessibility description */
    accessibilityDescription?: string;

    /** Whether to show space tooltip */
    showTooltip?: boolean;

    /** Tooltip content */
    spaceTooltip?: ReactNode;

    /** Tooltip position */
    tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';

    /** Whether to show space popover */
    showPopover?: boolean;

    /** Popover content */
    popover?: ReactNode;

    /** Popover trigger */
    popoverTrigger?: 'hover' | 'click' | 'focus';

    /** Whether space is animated */
    animated?: boolean;

    /** Animation duration in milliseconds */
    animationDuration?: number;

    /** Animation easing function */
    animationEasing?: 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out';

    /** Whether to use CSS animations */
    useCSSAnimation?: boolean;

    /** Whether to use SVG animations */
    useSVGAnimation?: boolean;

    /** Whether to use web animations */
    useWebAnimation?: boolean;

    /** Whether space is auto-resizable */
    autoResizable?: boolean;

    /** Auto resize delay in milliseconds */
    autoResizeDelay?: number;

    /** Whether space is scrollable */
    scrollable?: boolean;

    /** Scroll behavior */
    scrollBehavior?: 'auto' | 'smooth' | 'instant';

    /** Whether to show loading state */
    showLoading?: boolean;

    /** Loading text */
    loadingText?: string;

    /** Whether to show error state */
    showError?: boolean;

    /** Error text */
    errorText?: string;

    /** Whether to show empty state */
    showEmpty?: boolean;

    /** Empty text */
    emptyText?: string;

    /** Whether space is bordered */
    bordered?: boolean;

    /** Whether space is rounded */
    rounded?: boolean;

    /** Whether space is shadowed */
    shadowed?: boolean;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
