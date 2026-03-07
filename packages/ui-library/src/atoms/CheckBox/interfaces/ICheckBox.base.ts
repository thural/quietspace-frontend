/**
 * Base CheckBox Component Interface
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
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    IIconConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * CheckBox size types
 */
export type CheckBoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * CheckBox style configuration
 */
export interface ICheckBoxStyleConfig {
    size?: CheckBoxSize;
    disabled?: boolean;
    error?: boolean;
    focused?: boolean;
    checked?: boolean;
}

/**
 * Base CheckBox Component Props - Single Responsibility: CheckBox Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 * - IStateConfig: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
 * - IIconConfig: icon, position, size, color, onClick
 * - Component-specific: value, checked, checkBoxSize, label
 */
export interface IBaseCheckBoxProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, description, placeholder, showLabel, showDescription, formatValue
    IStateConfig,              // state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
    IIconConfig {              // icon, position, size, color, onClick
    // Inherits ALL display, state, and icon functionality from generalized interfaces

    // Component-specific properties (extracted from duplicate files)
    /** The value to be returned when checked */
    value?: string;

    /** Whether to checkbox is checked */
    checked?: boolean;

    /** Size variant of checkbox */
    checkBoxSize?: CheckBoxSize;

    /** Checkbox label (from Pure CheckBox) */
    label?: string;

    /** Component mounted state (from Pure CheckBox) */
    mounted?: boolean;

    /** Focus state from container (from Pure CheckBox) */
    isFocused?: boolean;

    /** Style configuration for advanced styling */
    styleConfig?: ICheckBoxStyleConfig;
}
