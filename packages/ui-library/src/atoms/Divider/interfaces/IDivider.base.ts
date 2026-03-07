/**
 * Base Divider Component Interface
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
    IDisplayConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Divider orientation types
 */
export type DividerOrientation = 'horizontal' | 'vertical';

/**
 * Divider variant types
 */
export type DividerVariant = 'solid' | 'dashed' | 'dotted' | 'double';

/**
 * Divider size types
 */
export type DividerSize = 'sm' | 'md' | 'lg';

/**
 * Divider label position types
 */
export type DividerLabelPosition = 'center' | 'left' | 'right' | 'top' | 'bottom';

/**
 * Base Divider Component Props - Single Responsibility: Divider Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: orientation, variant, thickness, length, color, label, labelPosition, labelSpacing, size, decorative
 */
export interface IBaseDividerProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, description, placeholder, showLabel, showDescription, formatValue
    // Inherits ALL display functionality from generalized interfaces

    // Component-specific properties
    /** Divider orientation */
    orientation?: DividerOrientation;

    /** Divider variant */
    dividerVariant?: DividerVariant;

    /** Divider thickness */
    thickness?: number;

    /** Divider length */
    length?: string | number;

    /** Divider color */
    color?: string;

    /** Show label/text */
    label?: string;

    /** Label position */
    labelPosition?: DividerLabelPosition;

    /** Label spacing */
    labelSpacing?: string | number;

    /** Divider size */
    size?: DividerSize;

    /** Is decorative only */
    decorative?: boolean;
}
