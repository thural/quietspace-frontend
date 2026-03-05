/**
 * Base Input Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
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
    IDisplayConfig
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
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: inputVariant, inputType, placeholder, value, defaultValue, name, required, readOnly, maxLength, minLength, pattern, autoComplete, autoFocus, multiline, rows, minHeight, inputLabel, startAdornment, endAdornment, icon config
 */
export interface IBaseInputProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, description, placeholder, showLabel, showDescription, formatValue
    /** Input variant for visual styling */
    inputVariant?: InputVariant;

    /** Input type attribute */
    inputType?: InputType;

    /** Input placeholder text */
    placeholder?: string;

    /** Input value */
    value?: string | number;

    /** Input default value */
    defaultValue?: string | number;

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

    /** Input label (ReactNode for flexibility) */
    inputLabel?: ReactNode;

    // Icon configuration (from IIconConfig)
    /** Icon source (string, component, or SVG) */
    icon?: string | ReactNode;

    /** Icon position */
    iconPosition?: 'left' | 'right' | 'top' | 'bottom';

    /** Icon size */
    iconSize?: ComponentSize;

    /** Icon color */
    iconColor?: string;

    /** Whether to show icon */
    showIcon?: boolean;

    /** Icon spacing from content */
    iconSpacing?: ComponentSpacing;

    /** Click handler for icon */
    onIconClick?: () => void;

    /** Start adornment (icon or text before input) */
    startAdornment?: ReactNode;

    /** End adornment (icon or text after input) */
    endAdornment?: ReactNode;

    /** Mouse enter handler */
    onMouseEnter?: (event: React.MouseEvent<HTMLInputElement>) => void;

    /** Mouse leave handler */
    onMouseLeave?: (event: React.MouseEvent<HTMLInputElement>) => void;

    /** Hover enter handler (from event handlers) */
    onHoverEnter?: () => void;

    /** Hover leave handler (from event handlers) */
    onHoverLeave?: () => void;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
