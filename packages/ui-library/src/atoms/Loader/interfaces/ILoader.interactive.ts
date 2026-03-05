/**
 * Interactive Loader Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseLoaderProps } from './ILoader.base';

/**
 * Interactive Loader Component Props - Single Responsibility: Interactive Loader Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseLoaderProps with interaction capabilities
 * - IBaseLoaderProps: All display functionality including onClick
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicts): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: onLoadingChange, onLoadComplete, onLoadStart, onLoadError, onProgressChange
 */
export interface IInteractiveLoaderProps extends
    IBaseLoaderProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseLoaderProps (including onClick)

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

    /** Progress change handler */
    onProgressChange?: (percent: number) => void;

    /** Whether loader is controlled */
    controlled?: boolean;

    /** Auto hide on complete */
    autoHide?: boolean;

    /** Auto hide delay in milliseconds */
    autoHideDelay?: number;

    /** Whether to retry on error */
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

    /** Whether to show cancel button */
    showCancel?: boolean;

    /** Cancel button text */
    cancelText?: string;

    /** Whether loader is cancellable */
    cancellable?: boolean;

    /** Whether loader is paused */
    paused?: boolean;

    /** Whether loader is indeterminate */
    indeterminate?: boolean;

    /** Whether to show progress text */
    showProgress?: boolean;

    /** Progress text format */
    progressFormat?: (percent: number) => string;

    /** Whether to show time remaining */
    showTimeRemaining?: boolean;

    /** Estimated time remaining in milliseconds */
    timeRemaining?: number;

    /** Whether to show percentage */
    showPercentage?: boolean;

    /** Whether to show loader animation */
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
}
