/**
 * Base Input Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ComponentSize } from '../../../utils/types';
import type { ComponentSpacing } from '../../../shared/interfaces/component-patterns/utility-types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    IAccessibilityConfig,
    IIconConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Input variant types
 */
export type InputVariant = 'outlined' | 'filled' | 'underlined' | 'standard';

/**
 * Input type types
 */
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

/**
 * Base Input Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 * - IStateConfig: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - IIconConfig: icon, position, size, color, showIcon, spacing, onIconClick
 * - Component-specific: inputVariant, inputType, name, required, readOnly, maxLength, minLength, pattern, autoComplete, autoFocus, multiline, rows, minHeight, startAdornment, endAdornment
 */
export interface IBaseInputProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, description, placeholder, showLabel, showDescription, formatValue
    IStateConfig,              // state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
    IAccessibilityConfig,     // ariaLabel, ariaDescribedBy, role, tabIndex
    IIconConfig {              // icon, position, size, color, showIcon, spacing, onIconClick
    /** Input variant for visual styling */
    inputVariant?: InputVariant;

    /** Input type attribute */
    inputType?: InputType;

    /** Input name attribute */
    name?: string;

    /** Whether input is required */
    required?: boolean;

    /** Whether input is read-only */
    readOnly?: boolean;

    /** Maximum length of input */
    maxLength?: number;

    /** Minimum length of input */
    minLength?: number;

    /** Input pattern for validation */
    pattern?: string;

    /** Input autocomplete attribute */
    autoComplete?: string;

    /** Whether input should auto-focus */
    autoFocus?: boolean;

    /** Whether input is multiline (textarea) */
    multiline?: boolean;

    /** Number of rows for multiline input */
    rows?: number;

    /** Minimum height for input */
    minHeight?: string;

    /** Start adornment (icon or text before input) */
    startAdornment?: ReactNode;

    /** End adornment (icon or text after input) */
    endAdornment?: ReactNode;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
