/**
 * Interactive Button Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Interactive Button Component Props - Single Responsibility: Interactive Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseButtonProps with interaction capabilities
 * - IBaseButtonProps: All display functionality including onClick, onMouseEnter, onMouseLeave
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Additional event handlers (excluding conflicting ones): onDoubleClick, onRightClick, onFocus, onBlur, onKeyDown, onKeyUp, onTouchStart, onTouchEnd, onTouchMove, onLongPress, onScroll, onResize
 * - Component-specific: interactiveVariant
 */
export interface IInteractiveButtonProps extends
    IBaseButtonProps,
    IClickInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL event handlers from IBaseButtonProps (onClick, onMouseEnter, onMouseLeave)

    // Additional event handlers from IEventHandlers (excluding conflicts)
    /** Double click handler */
    onDoubleClick?: () => void;

    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;

    /** Focus handler */
    onFocus?: () => void;

    /** Blur handler */
    onBlur?: () => void;

    /** Key down handler */
    onKeyDown?: (event: KeyboardEvent) => void;

    /** Key up handler */
    onKeyUp?: (event: KeyboardEvent) => void;

    /** Touch start handler (mobile) */
    onTouchStart?: (event: TouchEvent) => void;

    /** Touch end handler (mobile) */
    onTouchEnd?: (event: TouchEvent) => void;

    /** Touch move handler (mobile) */
    onTouchMove?: (event: TouchEvent) => void;

    /** Long press handler for mobile */
    onLongPress?: () => void;

    /** Scroll handler */
    onScroll?: (event: Event) => void;

    /** Resize handler */
    onResize?: (event: UIEvent) => void;

    // Component-specific extensions
    /** Interactive variant styling */
    interactiveVariant?: 'button' | 'link' | 'social';
}
