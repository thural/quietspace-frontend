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
import type { IBaseFlexContainerProps } from './IFlexContainer.base';

/**
 * Interactive FlexContainer Component Props - Single Responsibility: Interactive Layout Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseFlexContainerProps with interaction capabilities
 * - IBaseFlexContainerProps: All layout functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onLayoutChange, onResize, onScroll, onDragStart, onDragEnd, onDragOver, onDrop
 */
export interface IInteractiveFlexContainerProps extends 
    IBaseFlexContainerProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL layout functionality from IBaseFlexContainerProps (including onClick)
    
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
    onScroll?: (event: Event) => void;
    
    /** Resize handler */
    onResize?: (event: UIEvent) => void;
    
    // Component-specific extensions
    /** Layout change handler */
    onLayoutChange?: (layout: {
        width?: number;
        height?: number;
        flexDirection?: string;
        justifyContent?: string;
        alignItems?: string;
    }) => void;
    
    /** Container resize handler */
    onContainerResize?: (dimensions: {
        width: number;
        height: number;
    }) => void;
    
    /** Container scroll handler */
    onContainerScroll?: (scrollPosition: {
        scrollTop: number;
        scrollLeft: number;
    }) => void;
    
    /** Drag start handler */
    onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;
    
    /** Drag end handler */
    onDragEnd?: (event: React.DragEvent<HTMLDivElement>) => void;
    
    /** Drag over handler */
    onDragOver?: (event: React.DragEvent<HTMLDivElement>) => void;
    
    /** Drop handler */
    onDrop?: (event: React.DragEvent<HTMLDivElement>) => void;
    
    /** Whether container is interactive */
    interactive?: boolean;
    
    /** Whether container is hoverable */
    hoverable?: boolean;
    
    /** Whether container is clickable */
    clickable?: boolean;
    
    /** Whether container is focusable */
    focusable?: boolean;
    
    /** Whether container is keyboard navigable */
    keyboardNavigable?: boolean;
    
    /** Keyboard step */
    keyboardStep?: number;
    
    /** Whether to show keyboard hint */
    showKeyboardHint?: boolean;
    
    /** Keyboard hint text */
    keyboardHint?: string;
    
    /** Whether container is accessible */
    accessible?: boolean;
    
    /** Accessibility label */
    accessibilityLabel?: string;
    
    /** Accessibility description */
    accessibilityDescription?: string;
    
    /** Whether to show container tooltip */
    showTooltip?: boolean;
    
    /** Tooltip content */
    containerTooltip?: ReactNode;
    
    /** Tooltip position */
    tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
    
    /** Whether to show container popover */
    showPopover?: boolean;
    
    /** Popover content */
    popover?: ReactNode;
    
    /** Popover trigger */
    popoverTrigger?: 'hover' | 'click' | 'focus';
    
    /** Whether container is animated */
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
    
    /** Whether container is auto-resizable */
    autoResizable?: boolean;
    
    /** Auto resize delay in milliseconds */
    autoResizeDelay?: number;
    
    /** Whether container is scrollable */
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
    
    /** Whether container is bordered */
    bordered?: boolean;
    
    /** Whether container is rounded */
    rounded?: boolean;
    
    /** Whether container is shadowed */
    shadowed?: boolean;
    
    /** Override theme for proper typing */
    theme: ThemeTokens;
}
