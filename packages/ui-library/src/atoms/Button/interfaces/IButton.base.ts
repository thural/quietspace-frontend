/**
 * Base Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig,
    IIconConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Button variant options for different visual styles
 */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger' | 'warning' | 'success' | 'info' | 'outline' | 'ghost';

/**
 * Button type for HTML button element
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Button shape options
 */
export type ButtonShape = 'default' | 'pill' | 'square' | 'rounded';

/**
 * Base Button Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - IStateConfig: disabled, loading, error, success, warning, info, onStateChange
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - IIconConfig: icon, position, size, color, showIcon, spacing, onIconClick
 * - Component-specific: buttonVariant, size, fullWidth, rounded, outlined, gradient, type
 */
export interface IBaseButtonProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, label, description, placeholder, showLabel, showDescription, formatValue
    IStateConfig,              // disabled, state, active, readonly, visible, error, success, warning, info, onStateChange
    ILoadingConfig,            // isLoading, loadingText, loadingIndicator, showOverlay, disableInteractions, timeout, onLoadingStart, onLoadingEnd
    IAccessibilityConfig,     // ariaLabel, ariaDescribedBy, role, tabIndex
    IIconConfig {              // icon, position, size, color, showIcon, spacing, onIconClick
    // Component-specific extensions only
    /** Button variant for visual styling */
    buttonVariant?: ButtonVariant;

    /** Button size using ComponentSize enum */
    size?: ComponentSize;

    /** Whether button takes full width of container */
    fullWidth?: boolean;

    /** Whether button has rounded corners */
    rounded?: boolean;

    /** Whether button has outlined style */
    outlined?: boolean;

    /** Whether button has gradient background */
    gradient?: boolean;

    /** Button type for form submission */
    type?: ButtonType;

    /** Button shape variant */
    shape?: ButtonShape;
}
