/**
 * Interactive Skeleton Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ReactNode } from 'react';
import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseSkeletonProps } from './ISkeleton.base';

/**
 * Interactive Skeleton Component Props - Single Responsibility: Interactive Skeleton Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseSkeletonProps with interaction capabilities
 * - IBaseSkeletonProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onLoadingChange, onLoadComplete, onLoadStart, onLoadError, onRetry, onRefresh
 */
export interface IInteractiveSkeletonProps extends
    IBaseSkeletonProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseSkeletonProps (including onClick)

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
    /** Loading state change handler */
    onLoadingChange?: (loading: boolean) => void;

    /** Load complete handler */
    onLoadComplete?: () => void;

    /** Load start handler */
    onLoadStart?: () => void;

    /** Load error handler */
    onLoadError?: (error: Error) => void;

    /** Retry handler */
    onRetry?: () => void;

    /** Refresh handler */
    onRefresh?: () => void;

    /** Whether skeleton is controlled */
    controlled?: boolean;

    /** Auto hide on complete */
    autoHide?: boolean;

    /** Auto hide delay in milliseconds */
    autoHideDelay?: number;

    /** Whether skeleton is retryable */
    retryable?: boolean;

    /** Retry count */
    retryCount?: number;

    /** Maximum retry attempts */
    maxRetries?: number;

    /** Retry delay in milliseconds */
    retryDelay?: number;

    /** Whether to show retry button */
    showRetry?: boolean;

    /** Retry button text */
    retryText?: string;

    /** Whether to show refresh button */
    showRefresh?: boolean;

    /** Refresh button text */
    refreshText?: string;

    /** Whether to show cancel button */
    showCancel?: boolean;

    /** Cancel button text */
    cancelText?: string;

    /** Whether skeleton is cancellable */
    cancellable?: boolean;

    /** Whether skeleton is refreshable */
    refreshable?: boolean;

    /** Whether skeleton is pausable */
    pausable?: boolean;

    /** Whether skeleton is resumable */
    resumable?: boolean;

    /** Whether skeleton is paused */
    paused?: boolean;

    /** Whether skeleton is indeterminate */
    indeterminate?: boolean;

    /** Whether to show loading text */
    showLoadingText?: boolean;

    /** Loading text */
    loadingText?: string;

    /** Whether to show error text */
    showErrorText?: boolean;

    /** Error text */
    errorText?: string;

    /** Whether to show success text */
    showSuccessText?: boolean;

    /** Success text */
    successText?: string;

    /** Whether to show progress indicator */
    showProgress?: boolean;

    /** Progress percentage */
    progress?: number;

    /** Whether to show time remaining */
    showTimeRemaining?: boolean;

    /** Estimated time remaining in milliseconds */
    timeRemaining?: number;

    /** Whether to show percentage */
    showPercentage?: boolean;

    /** Whether to show skeleton animation */
    showAnimation?: boolean;

    /** Animation duration in milliseconds */
    animationDuration?: number;

    /** Whether to use CSS animations */
    useCSSAnimation?: boolean;

    /** Whether to use SVG animations */
    useSVGAnimation?: boolean;

    /** Whether to use canvas animations */
    useCanvasAnimation?: boolean;

    /** Whether to use web animations */
    useWebAnimation?: boolean;

    /** Whether skeleton is interactive */
    interactive?: boolean;

    /** Whether skeleton is hoverable */
    hoverable?: boolean;

    /** Whether skeleton is clickable */
    clickable?: boolean;

    /** Whether skeleton is focusable */
    focusable?: boolean;

    /** Whether skeleton is keyboard navigable */
    keyboardNavigable?: boolean;

    /** Keyboard step */
    keyboardStep?: number;

    /** Whether to show keyboard hint */
    showKeyboardHint?: boolean;

    /** Keyboard hint text */
    keyboardHint?: string;

    /** Whether skeleton is accessible */
    accessible?: boolean;

    /** Accessibility label */
    accessibilityLabel?: string;

    /** Accessibility description */
    accessibilityDescription?: string;

    /** Whether to show skeleton tooltip */
    showTooltip?: boolean;

    /** Tooltip content */
    skeletonTooltip?: ReactNode;

    /** Tooltip position */
    tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';

    /** Whether to show skeleton popover */
    showPopover?: boolean;

    /** Popover content */
    popover?: ReactNode;

    /** Popover trigger */
    popoverTrigger?: 'hover' | 'click' | 'focus';

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
