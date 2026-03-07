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
    IStateConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * CheckBox size types
 */
export type CheckBoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Base CheckBox Component Props - Single Responsibility: CheckBox Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 * - IStateConfig: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
 * - Component-specific: value, checked, size
 */
export interface IBaseCheckBoxProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, description, placeholder, showLabel, showDescription, formatValue
    IStateConfig {              // state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
    // Inherits ALL display and state functionality from generalized interfaces

    // Component-specific properties
    /** The value to be returned when checked */
    value?: string;

    /** Whether to checkbox is checked */
    checked?: boolean;

    /** Size variant of checkbox */
    checkBoxSize?: CheckBoxSize;
}
