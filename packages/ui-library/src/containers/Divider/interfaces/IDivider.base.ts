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
import type { ComponentSize } from '../../../utils/types';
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
 * Divider thickness types
 */
export type DividerThickness = 'thin' | 'medium' | 'thick';

/**
 * Base Divider Component Props - Single Responsibility: Visual Separation Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: dividerOrientation, dividerVariant, dividerThickness, color, margin, padding, textPosition, fullWidth
 */
export interface IBaseDividerProps extends 
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Divider orientation */
    dividerOrientation?: DividerOrientation;

    /** Divider variant style */
    dividerVariant?: DividerVariant;

    /** Divider thickness */
    dividerThickness?: DividerThickness;

    /** Custom divider color */
    color?: string;

    /** Custom margin */
    margin?: string | number;

    /** Custom padding */
    padding?: string | number;

    /** Text position for text dividers */
    textPosition?: 'left' | 'center' | 'right';

    /** Whether divider should be full width */
    fullWidth?: boolean;

    /** Container size */
    containerSize?: ComponentSize;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
