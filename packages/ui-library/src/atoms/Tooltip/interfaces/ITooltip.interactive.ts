/**
 * Interactive Tooltip Component Interface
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
import type { IBaseTooltipProps } from './ITooltip.base';

/**
 * Interactive Tooltip Component Props - Single Responsibility: Interactive Tooltip Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseTooltipProps with interaction capabilities
 * - IBaseTooltipProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onVisibleChange, onShow, onHide, onPositionChange, onAlign, onPopupAlign
 */
export interface IInteractiveTooltipProps extends 
    IBaseTooltipProps, 
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseTooltipProps (including onClick)
    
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
    /** Tooltip visibility change handler */
    onVisibleChange?: (visible: boolean) => void;
    
    /** Tooltip show handler */
    onShow?: () => void;
    
    /** Tooltip hide handler */
    onHide?: () => void;
    
    /** Tooltip position change handler */
    onPositionChange?: (position: { top: number; left: number }) => void;
    
    /** Tooltip align handler */
    onAlign?: (source: any, target: any) => void;
    
    /** Tooltip popup align handler */
    onPopupAlign?: (source: any, target: any) => void;
    
    /** Whether tooltip is open */
    open?: boolean;
    
    /** Default open state */
    defaultOpen?: boolean;
    
    /** Whether to get popup container from parent */
    getPopupContainer?: () => HTMLElement;
    
    /** Whether to force render */
    forceRender?: boolean;
    
    /** Whether to auto adjust overflow */
    autoAdjustOverflow?: boolean;
    
    /** Whether to destroy on close */
    destroyOnClose?: boolean;
    
    /** Whether to preserve tooltip on hover */
    preserveTooltipOnHover?: boolean;
    
    /** Whether to preserve tooltip on click */
    preserveTooltipOnClick?: boolean;
    
    /** Whether to show arrow */
    showArrow?: boolean;
    
    /** Arrow point at center */
    arrowPointAtCenter?: boolean;
    
    /** Tooltip max width */
    maxWidth?: number | string;
    
    /** Tooltip min width */
    minWidth?: number | string;
    
    /** Tooltip max height */
    maxHeight?: number | string;
    
    /** Tooltip min height */
    minHeight?: number | string;
    
    /** Whether to wrap content */
    wrap?: boolean;
    
    /** Whether to allow HTML content */
    allowHTML?: boolean;
    
    /** Whether to overlay tooltip */
    overlay?: boolean;
    
    /** Tooltip transition name */
    transitionName?: string;
    
    /** Tooltip animation */
    animation?: string | boolean;
    
    /** Whether to use CSS transform */
    useCSS3Transform?: boolean;
}
