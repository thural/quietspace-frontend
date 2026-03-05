/**
 * Interactive Pagination Component Interface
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
import type { IBasePaginationProps, IPaginationItem } from './IPagination.base';

/**
 * Interactive Pagination Component Props - Single Responsibility: Interactive Pagination Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BasePaginationProps with interaction capabilities
 * - IBasePaginationProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onItemHover, onItemLeave, onPageChange, onPageSizeChange, onQuickJump, onFirst, onLast, onPrev, onNext
 */
export interface IInteractivePaginationProps extends 
    IBasePaginationProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBasePaginationProps (including onClick)
    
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
    /** Pagination item hover handler */
    onItemHover?: (item: IPaginationItem, index: number) => void;
    
    /** Pagination item leave handler */
    onItemLeave?: (item: IPaginationItem, index: number) => void;
    
    /** Pagination page change handler */
    onPageChange?: (page: number) => void;
    
    /** Pagination page size change handler */
    onPageSizeChange?: (pageSize: number) => void;
    
    /** Pagination quick jump handler */
    onQuickJump?: (page: number) => void;
    
    /** Pagination first page handler */
    onFirst?: () => void;
    
    /** Pagination last page handler */
    onLast?: () => void;
    
    /** Pagination prev page handler */
    onPrev?: () => void;
    
    /** Pagination next page handler */
    onNext?: () => void;
    
    /** Whether pagination is interactive */
    interactive?: boolean;
    
    /** Whether pagination is hoverable */
    hoverable?: boolean;
    
    /** Whether pagination is clickable */
    clickable?: boolean;
    
    /** Whether pagination is focusable */
    focusable?: boolean;
    
    /** Whether pagination is keyboard navigable */
    keyboardNavigable?: boolean;
    
    /** Keyboard step */
    keyboardStep?: number;
    
    /** Whether to show keyboard hint */
    showKeyboardHint?: boolean;
    
    /** Keyboard hint text */
    keyboardHint?: string;
    
    /** Whether pagination is accessible */
    accessible?: boolean;
    
    /** Accessibility label */
    accessibilityLabel?: string;
    
    /** Accessibility description */
    accessibilityDescription?: string;
    
    /** Whether to show pagination tooltip */
    showTooltip?: boolean;
    
    /** Tooltip content */
    paginationTooltip?: ReactNode;
    
    /** Tooltip position */
    tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
    
    /** Whether to show pagination popover */
    showPopover?: boolean;
    
    /** Popover content */
    popover?: ReactNode;
    
    /** Popover trigger */
    popoverTrigger?: 'hover' | 'click' | 'focus';
    
    /** Whether pagination is animated */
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
    
    /** Whether pagination is auto-scrollable */
    autoScrollable?: boolean;
    
    /** Auto scroll delay in milliseconds */
    autoScrollDelay?: number;
    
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
    
    /** Whether pagination is compact */
    compact?: boolean;
    
    /** Whether pagination is bordered */
    bordered?: boolean;
    
    /** Whether pagination is rounded */
    rounded?: boolean;
    
    /** Whether pagination is shadowed */
    shadowed?: boolean;
    
    /** Override theme for proper typing */
    theme: ThemeTokens;
}
