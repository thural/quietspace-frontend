/**
 * Base Loader Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IAccessibilityConfig
} from '../../../shared/interfaces/component-patterns';

/**
 * Loader variant types
 */
export type LoaderVariant = 'spinner' | 'dots' | 'bars' | 'pulse' | 'wave';

/**
 * Base Loader Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - Component-specific: variant, size, color, borderWidth
 */
export interface IBaseLoaderProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IAccessibilityConfig {     // ariaLabel, ariaDescribedBy, role, tabIndex
    /** Loader variant for different animation types */
    variant?: LoaderVariant;

    /** Loader size */
    size?: ComponentSize;

    /** Custom loader color */
    color?: string;

    /** Border width for spinner type */
    borderWidth?: string;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
