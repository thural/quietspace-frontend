/**
 * Interactive Divider Component Interface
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
import type { IBaseDividerProps } from './IDivider.base';

/**
 * Interactive Divider Component Props - Single Responsibility: Interactive Visual Separation
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseDividerProps with interaction capabilities
 * - IBaseDividerProps: All divider functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onDividerClick, onDividerHover, onDividerLeave, onResize, onVisibilityChange
 */
export interface IInteractiveDividerProps extends 
    IBaseDividerProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL divider functionality from IBaseDividerProps (including onClick)
    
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
    /** Divider click handler */
    onDividerClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    
    /** Divider hover handler */
    onDividerHover?: (event: React.MouseEvent<HTMLDivElement>) => void;
    
    /** Divider leave handler */
    onDividerLeave?: (event: React.MouseEvent<HTMLDivElement>) => void;
    
    /** Divider resize handler */
    onDividerResize?: (dimensions: {
        width: number;
        height: number;
    }) => void;
    
    /** Visibility change handler */
    onVisibilityChange?: (isVisible: boolean) => void;
    
    /** Whether divider is interactive */
    interactive?: boolean;
    
    /** Whether divider is hoverable */
    hoverable?: boolean;
    
    /** Whether divider is clickable */
    clickable?: boolean;
    
    /** Whether divider is focusable */
    focusable?: boolean;
    
    /** Whether divider is keyboard navigable */
    keyboardNavigable?: boolean;
    
    /** Keyboard step */
    keyboardStep?: number;
    
    /** Whether to show keyboard hint */
    showKeyboardHint?: boolean;
    
    /** Keyboard hint text */
    keyboardHint?: string;
    
    /** Whether divider is accessible */
    accessible?: boolean;
    
    /** Accessibility label */
    accessibilityLabel?: string;
    
    /** Accessibility description */
    accessibilityDescription?: string;
    
    /** Whether to show divider tooltip */
    showTooltip?: boolean;
    
    /** Tooltip content */
    dividerTooltip?: ReactNode;
    
    /** Tooltip position */
    tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
    
    /** Whether to show divider popover */
    showPopover?: boolean;
    
    /** Popover content */
    popover?: ReactNode;
    
    /** Popover trigger */
    popoverTrigger?: 'hover' | 'click' | 'focus';
    
    /** Whether divider is animated */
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
    
    /** Whether divider is auto-resizable */
    autoResizable?: boolean;
    
    /** Auto resize delay in milliseconds */
    autoResizeDelay?: number;
    
    /** Whether divider is scrollable */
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
    
    /** Whether divider is bordered */
    bordered?: boolean;
    
    /** Whether divider is rounded */
    rounded?: boolean;
    
    /** Whether divider is shadowed */
    shadowed?: boolean;
    
    /** Override theme for proper typing */
    theme: ThemeTokens;
}
