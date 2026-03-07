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
 * - IEventHandlers: All event handlers (excluding conflicts with base)
 * - Component-specific: interactiveVariant
 */
export interface IInteractiveButtonProps extends
    IBaseButtonProps,
    IClickInteractionConfig,
    IInteractionConfig,
    IEventHandlers {
    // Inherits ALL click interaction functionality from generalized interfaces
    // Inherits ALL base interaction functionality from IInteractionConfig
    // Inherits ALL event handlers from IEventHandlers (excluding conflicts)

    // Component-specific extensions
    /** Interactive variant for different interaction patterns */
    interactiveVariant?: 'button' | 'toggle' | 'menu' | 'dropdown';
}
