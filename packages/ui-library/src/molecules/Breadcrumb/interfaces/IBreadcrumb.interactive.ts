/**
 * Interactive Breadcrumb Component Interface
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
import type { IBaseBreadcrumbProps, IBreadcrumbItem } from './IBreadcrumb.base';

/**
 * Interactive Breadcrumb Component Props - Single Responsibility: Interactive Breadcrumb Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseBreadcrumbProps with interaction capabilities
 * - IBaseBreadcrumbProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onChange, onHomeClick, onItemHover, onItemLeave, onBreadcrumbClick, onNavigation
 */
export interface IInteractiveBreadcrumbProps extends
    IBaseBreadcrumbProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseBreadcrumbProps (including onClick)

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
    /** Breadcrumb change handler */
    onChange?: (item: IBreadcrumbItem, index: number) => void;

    /** Breadcrumb home click handler */
    onHomeClick?: () => void;

    /** Breadcrumb item hover handler */
    onItemHover?: (item: IBreadcrumbItem, index: number) => void;

    /** Breadcrumb item leave handler */
    onItemLeave?: (item: IBreadcrumbItem, index: number) => void;

    /** Breadcrumb click handler */
    onBreadcrumbClick?: (item: IBreadcrumbItem, index: number) => void;

    /** Breadcrumb navigation handler */
    onNavigation?: (path: string[]) => void;

    /** Whether breadcrumb is interactive */
    interactive?: boolean;

    /** Whether breadcrumb is hoverable */
    hoverable?: boolean;

    /** Whether breadcrumb is clickable */
    clickable?: boolean;

    /** Whether breadcrumb is focusable */
    focusable?: boolean;

    /** Whether breadcrumb is keyboard navigable */
    keyboardNavigable?: boolean;

    /** Keyboard step */
    keyboardStep?: number;

    /** Whether to show keyboard hint */
    showKeyboardHint?: boolean;

    /** Keyboard hint text */
    keyboardHint?: string;

    /** Whether breadcrumb is accessible */
    accessible?: boolean;

    /** Accessibility label */
    accessibilityLabel?: string;

    /** Accessibility description */
    accessibilityDescription?: string;

    /** Whether to show breadcrumb tooltip */
    showTooltip?: boolean;

    /** Tooltip content */
    breadcrumbTooltip?: ReactNode;

    /** Tooltip position */
    tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';

    /** Whether to show breadcrumb popover */
    showPopover?: boolean;

    /** Popover content */
    popover?: ReactNode;

    /** Popover trigger */
    popoverTrigger?: 'hover' | 'click' | 'focus';

    /** Whether breadcrumb is animated */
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

    /** Whether breadcrumb is collapsible */
    collapsible?: boolean;

    /** Whether breadcrumb is collapsed */
    collapsed?: boolean;

    /** Collapse on click */
    collapseOnClick?: boolean;

    /** Collapse button text */
    collapseText?: string;

    /** Expand button text */
    expandText?: string;

    /** Whether to show collapse button */
    showCollapseButton?: boolean;

    /** Whether breadcrumb is draggable */
    draggable?: boolean;

    /** Drag start handler */
    onDragStart?: (item: IBreadcrumbItem, index: number) => void;

    /** Drag end handler */
    onDragEnd?: (item: IBreadcrumbItem, index: number) => void;

    /** Drag change handler */
    onDragChange?: (items: IBreadcrumbItem[]) => void;

    /** Whether breadcrumb is droppable */
    droppable?: boolean;

    /** Drop handler */
    onDrop?: (item: IBreadcrumbItem, targetIndex: number) => void;

    /** Whether breadcrumb is resizable */
    resizable?: boolean;

    /** Breadcrumb resize handler */
    onBreadcrumbResize?: (width: number) => void;

    /** Whether breadcrumb is scrollable */
    scrollable?: boolean;

    /** Scroll position */
    scrollPosition?: 'start' | 'center' | 'end';

    /** Whether to show scroll buttons */
    showScrollButtons?: boolean;

    /** Scroll step amount */
    scrollStep?: number;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
