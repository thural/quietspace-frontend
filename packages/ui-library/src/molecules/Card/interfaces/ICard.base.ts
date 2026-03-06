/**
 * Base Card Component Interface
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
 * Card variant types
 */
export type CardVariant = 'default' | 'outlined' | 'elevated' | 'filled' | 'ghost';

/**
 * Card image position types
 */
export type CardImagePosition = 'top' | 'bottom' | 'left' | 'right' | 'background';

/**
 * Card radius types
 */
export type CardRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Card padding types
 */
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Base Card Component Props - Single Responsibility: Display Only
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends complete generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - IStateConfig: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
 * - IAccessibilityConfig: ariaLabel, ariaDescribedBy, role, tabIndex
 * - IIconConfig: icon, position, size, color, showIcon, spacing, onIconClick
 * - Component-specific: cardVariant, title, subtitle, footer, header, image, imageAlt, imagePosition, radius, shadow, border, padding
 */
export interface IBaseCardProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig,            // value, label, description, placeholder, showLabel, showDescription, formatValue
    IStateConfig,              // state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
    IAccessibilityConfig,     // ariaLabel, ariaDescribedBy, role, tabIndex
    IIconConfig {              // icon, position, size, color, showIcon, spacing, onIconClick
    /** Card variant for visual styling */
    cardVariant?: CardVariant;

    /** Card title */
    title?: string | ReactNode;

    /** Card subtitle */
    subtitle?: string | ReactNode;

    /** Card footer content */
    footer?: ReactNode;

    /** Card header content (overrides title/subtitle) */
    header?: ReactNode;

    /** Card image */
    image?: string;

    /** Card image alt text */
    imageAlt?: string;

    /** Card image position */
    imagePosition?: CardImagePosition;

    /** Card border radius */
    radius?: CardRadius;

    /** Card shadow */
    shadow?: boolean;

    /** Card border */
    border?: boolean;

    /** Card padding */
    padding?: CardPadding;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
