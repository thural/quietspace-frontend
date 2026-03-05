/**
 * Interactive Progress Component Interface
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
import type { IBaseProgressProps } from './IProgress.base';

/**
 * Interactive Progress Component Props - Single Responsibility: Interactive Progress Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseProgressProps with interaction capabilities
 * - IBaseProgressProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onProgressChange, onComplete, onError, onStart, onPause, onResume, onReset
 */
export interface IInteractiveProgressProps extends
    IBaseProgressProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseProgressProps (including onClick)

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
    /** Progress change handler */
    onProgressChange?: (percent: number) => void;

    /** Progress complete handler */
    onComplete?: () => void;

    /** Progress error handler */
    onError?: (error: Error) => void;

    /** Progress start handler */
    onStart?: () => void;

    /** Progress pause handler */
    onPause?: () => void;

    /** Progress resume handler */
    onResume?: () => void;

    /** Progress reset handler */
    onReset?: () => void;

    /** Whether progress is controlled */
    controlled?: boolean;

    /** Whether progress is auto-starting */
    autoStart?: boolean;

    /** Auto start delay in milliseconds */
    autoStartDelay?: number;

    /** Whether progress is pausable */
    pausable?: boolean;

    /** Whether progress is resumable */
    resumable?: boolean;

    /** Whether progress is resettable */
    resettable?: boolean;

    /** Whether progress is cancellable */
    cancellable?: boolean;

    /** Auto hide on complete */
    autoHide?: boolean;

    /** Auto hide delay in milliseconds */
    autoHideDelay?: number;

    /** Whether to show pause button */
    showPause?: boolean;

    /** Whether to show resume button */
    showResume?: boolean;

    /** Whether to show reset button */
    showReset?: boolean;

    /** Whether to show cancel button */
    showCancel?: boolean;

    /** Pause button text */
    pauseText?: string;

    /** Resume button text */
    resumeText?: string;

    /** Reset button text */
    resetText?: string;

    /** Cancel button text */
    cancelText?: string;

    /** Whether progress is animated */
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

    /** Whether to show progress tooltip */
    showTooltip?: boolean;

    /** Tooltip content */
    progressTooltip?: ReactNode;

    /** Tooltip position */
    tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';

    /** Whether to show progress popover */
    showPopover?: boolean;

    /** Popover content */
    popover?: ReactNode;

    /** Popover trigger */
    popoverTrigger?: 'hover' | 'click' | 'focus';

    /** Whether progress is draggable */
    draggable?: boolean;

    /** Progress drag step */
    dragStep?: number;

    /** Drag start handler */
    onDragStart?: (percent: number) => void;

    /** Drag end handler */
    onDragEnd?: (percent: number) => void;

    /** Drag change handler */
    onDragChange?: (percent: number) => void;

    /** Whether progress is keyboard controllable */
    keyboardControllable?: boolean;

    /** Keyboard step increment */
    keyboardStep?: number;

    /** Whether to show keyboard hint */
    showKeyboardHint?: boolean;

    /** Keyboard hint text */
    keyboardHint?: string;

    /** Whether progress is accessible */
    accessible?: boolean;

    /** Accessibility label */
    accessibilityLabel?: string;

    /** Accessibility description */
    accessibilityDescription?: string;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
