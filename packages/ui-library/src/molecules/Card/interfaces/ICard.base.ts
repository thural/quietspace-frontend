/**
 * Base Card Component Interface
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
    IDisplayConfig,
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
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: cardVariant, title, subtitle, footer, header, image, imageAlt, imagePosition, radius, shadow, border, padding, icon config, mouse handlers
 */
export interface IBaseCardProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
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

    /** Mouse enter handler */
    onMouseEnter?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Mouse leave handler */
    onMouseLeave?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Hover enter handler (from event handlers) */
    onHoverEnter?: () => void;

    /** Hover leave handler (from event handlers) */
    onHoverLeave?: () => void;

    /** Override theme for proper typing */
    theme: ThemeTokens;
}
