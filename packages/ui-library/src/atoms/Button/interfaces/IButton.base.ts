/**
 * Base Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    IAccessibilityConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Button variant type for visual styling
 */
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark' | 'ghost' | 'outline' | 'tertiary';

/**
 * Button type for HTML button element
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Base Button Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - IStateConfig: disabled, loading, error, success, warning, info
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - Component-specific: buttonVariant, size, fullWidth, rounded, outlined, gradient, type
 */
export interface IBaseButtonProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, label, description, placeholder, showLabel, showDescription, formatValue
    IStateConfig,              // disabled, loading, error, success, warning, info
    IAccessibilityConfig {     // ariaLabel, ariaDescribedBy, role, tabIndex
    /** Button variant for visual styling */
    buttonVariant?: ButtonVariant;

    /** Button size for spacing and typography */
    size?: ComponentSize;

    /** Full width button modifier */
    fullWidth?: boolean;

    /** Rounded button modifier (pill shape) */
    rounded?: boolean;

    /** Outlined button modifier (no background) */
    outlined?: boolean;

    /** Gradient button modifier */
    gradient?: boolean;

    /** Button type attribute */
    type?: ButtonType;

    /** Loading state for async operations */
    loading?: boolean;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
