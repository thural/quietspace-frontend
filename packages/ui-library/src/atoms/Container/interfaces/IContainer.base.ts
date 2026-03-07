/**
 * Base Container Component Interface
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
    IAccessibilityConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Container variant types
 */
export type ContainerVariant = 'default' | 'centered' | 'fluid' | 'constrained';

/**
 * Container size types
 */
export type ContainerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Container padding types
 */
export type ContainerPadding = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;

/**
 * Container margin types
 */
export type ContainerMargin = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;

/**
 * Base Container Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - Component-specific: variant, size, padding, margin, maxWidth, minWidth, fullHeight, verticalAlign, horizontalAlign, overflow, backgroundColor, borderRadius, boxShadow, as
 */
export interface IBaseContainerProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IAccessibilityConfig {     // ariaLabel, ariaDescribedBy, role, tabIndex
    /** Container variant for different layout behaviors */
    variant?: ContainerVariant;

    /** Container size for responsive design */
    size?: ContainerSize;

    /** Container padding */
    padding?: ContainerPadding;

    /** Container margin */
    margin?: ContainerMargin;

    /** Maximum width for constrained variant */
    maxWidth?: string;

    /** Minimum width */
    minWidth?: string;

    /** Full height */
    fullHeight?: boolean;

    /** Vertical alignment */
    verticalAlign?: 'top' | 'center' | 'bottom' | 'stretch';

    /** Horizontal alignment */
    horizontalAlign?: 'left' | 'center' | 'right' | 'stretch';

    /** Enable overflow handling */
    overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';

    /** Background color */
    backgroundColor?: string;

    /** Border radius */
    borderRadius?: string;

    /** Box shadow */
    boxShadow?: string;

    /** Render as different HTML element for semantic HTML */
    as?: React.ElementType;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
