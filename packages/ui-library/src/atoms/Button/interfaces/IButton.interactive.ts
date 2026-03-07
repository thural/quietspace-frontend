/**
 * Interactive Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IClickInteractionConfig,
    IEventHandlers,
    IInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Interactive Button Component Props - Single Responsibility: Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseButtonProps with complete interaction capabilities
 * - IBaseButtonProps: All display functionality including state and accessibility
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - IInteractionConfig: enabled, disabled, isLoading, tooltip, keyboardShortcut
 * - Component-specific: interactiveVariant
 */
export interface IInteractiveButtonProps extends
    IBaseButtonProps,
    IClickInteractionConfig,
    IInteractionConfig {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL base interaction functionality from IInteractionConfig

    // Component-specific extensions
    /** Interactive variant for different interaction patterns */
    interactiveVariant?: 'button' | 'toggle' | 'menu' | 'dropdown';

    // Additional event handlers from IEventHandlers (excluding conflicts with base)
    /** Double click handler */
    onDoubleClick?: () => void;

    /** Right click handler */
    onRightClick?: (event: MouseEvent) => void;

    /** Key down handler */
    onKeyDown?: (event: KeyboardEvent) => void;

    /** Key up handler */
    onKeyUp?: (event: KeyboardEvent) => void;

    /** Touch start handler */
    onTouchStart?: (event: TouchEvent) => void;

    /** Touch end handler */
    onTouchEnd?: (event: TouchEvent) => void;

    /** Touch move handler */
    onTouchMove?: (event: TouchEvent) => void;

    /** Long press handler */
    onLongPress?: () => void;

    /** Scroll handler */
    onScroll?: (event: Event) => void;

    /** Resize handler */
    onResize?: (event: UIEvent) => void;
}
