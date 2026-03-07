/**
 * Interactive Input Component Interface
 * 
 * Revolutionary atomic interface with optimized enterprise patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IInteractionConfig,
    IAnalyticsConfig,
    IFormIntegrationConfig,
    IPublicAPI,
    IInputAnalyticsData,
    IEnterpriseConfig,
    IEnterpriseComponentEnhancement
} from '../../../shared/interfaces/component-patterns';
import type { IBaseInputProps } from './IInput.base';

/**
 * Interactive Input Component Props - Single Responsibility: Interactive Display
 * Uses optimized enterprise patterns for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseInputProps with standard enterprise capabilities
 * - IBaseInputProps: All display functionality including state, accessibility, and icon config
 * - IInteractionConfig: enabled, disabled, isLoading, tooltip, keyboardShortcut
 * - IAnalyticsConfig<IInputAnalyticsData>: Standard analytics tracking (non-enterprise)
 * - IFormIntegrationConfig<string | number>: Form integration for input state
 * - Component-specific: Input-specific event handlers and convenience methods
 */
export interface IInteractiveInputProps extends
    IBaseInputProps,
    IInteractionConfig,
    IEnterpriseConfig<string | number, IInputAnalyticsData> {
    // Inherits ALL display functionality from IBaseInputProps
    // Inherits ALL interaction functionality from IInteractionConfig
    // Inherits ALL standard enterprise functionality from IEnterpriseConfig
    // Analytics: onAnalytics(action, IInputAnalyticsData)
    // Form Integration: onFormChange(name, value), name

    // Public API methods for external control
    publicAPI?: IPublicAPI<string | number>;

    // Input-specific event handlers (excluding conflicts with generalized interfaces)
    /** Change handler */
    onChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Input handler */
    onInput?: (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Select handler */
    onSelect?: (event: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Paste handler */
    onPaste?: (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Cut handler */
    onCut?: (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Copy handler */
    onCopy?: (event: React.ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Value change handler (convenience) */
    onValueChange?: (value: string | number) => void;

    /** Focus change handler (convenience) */
    onFocusChange?: (focused: boolean) => void;

    /** Input validation handler */
    onValidate?: (value: string | number) => boolean | string;

    /** Input format handler */
    onFormat?: (value: string | number) => string | number;

    /** Input transform handler */
    onTransform?: (value: string | number) => string | number;

    /** Character count change handler */
    onCharacterCountChange?: (count: number) => void;

    /** Input submit handler (Ctrl+Enter) */
    onSubmit?: (value: string | number) => void;

    /** Input clear handler */
    onClear?: () => void;

    /** Input reset handler */
    onReset?: () => void;
}
