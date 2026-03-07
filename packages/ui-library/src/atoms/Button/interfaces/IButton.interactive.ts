/**
 * Interactive Button Component Interface
 * 
 * Revolutionary atomic interface with optimized enterprise patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IButtonAnalyticsData,
    IClickInteractionConfig,
    IEnterpriseConfig,
    IInteractionConfig,
    IPublicAPI
} from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Interactive Button Component Props - Single Responsibility: Interactive Display
 * Uses optimized enterprise patterns for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseButtonProps with standard enterprise capabilities
 * - IBaseButtonProps: All display functionality including state and accessibility
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - IInteractionConfig: enabled, disabled, isLoading, tooltip, keyboardShortcut
 * - IAnalyticsConfig<IButtonAnalyticsData>: Standard analytics tracking (non-enterprise)
 * - IFormIntegrationConfig<boolean>: Form integration for button state
 * - Component-specific: interactiveVariant, publicAPI
 */
export interface IInteractiveButtonProps extends
    IBaseButtonProps,
    IClickInteractionConfig,
    IInteractionConfig,
    IEnterpriseConfig<boolean, IButtonAnalyticsData> {
    // Inherits ALL interaction functionality from generalized interfaces
    // Inherits ALL standard enterprise functionality from IEnterpriseConfig
    // Analytics: onAnalytics(action, IButtonAnalyticsData)
    // Form Integration: onFormChange(name, value), name

    // Component-specific extensions
    /** Interactive variant for different interaction patterns */
    interactiveVariant?: 'button' | 'toggle' | 'menu' | 'dropdown';

    /** Public API methods for external control */
    publicAPI?: IPublicAPI<boolean>;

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
