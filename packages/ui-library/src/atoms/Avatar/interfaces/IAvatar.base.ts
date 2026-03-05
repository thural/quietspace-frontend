/**
 * Base Avatar Component Interface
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
 * Avatar variant types
 */
export type AvatarVariant = 'circle' | 'square' | 'rounded' | 'hexagon';

/**
 * Avatar size types
 */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Avatar fallback types
 */
export type AvatarFallback = 'initials' | 'icon' | 'placeholder';

/**
 * Base Avatar Component Props - Single Responsibility: Display Only
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends generalized interfaces with component-specific properties
 * - IPureComponentProps: id, className, testId, children, theme, onClick, style, aria-label, role
 * - IDisplayConfig: value, label, description, placeholder, showLabel, showDescription, formatValue
 * - Component-specific: avatarVariant, avatarSize, src, alt, fallback, fallbackText, backgroundColor, textColor, borderColor, borderWidth
 */
export interface IBaseAvatarProps extends
    IPureComponentProps,        // id, className, testId, children, theme, onClick, style, aria-label, role
    IDisplayConfig {            // value, label, description, placeholder, showLabel, showDescription, formatValue
    /** Avatar variant for visual styling */
    avatarVariant?: AvatarVariant;

    /** Avatar size */
    avatarSize?: AvatarSize;

    /** Avatar image source */
    src?: string;

    /** Avatar alt text */
    alt?: string;

    /** Avatar fallback type */
    fallback?: AvatarFallback;

    /** Fallback text (for initials) */
    fallbackText?: string;

    /** Background color */
    backgroundColor?: string;

    /** Text color */
    textColor?: string;

    /** Border color */
    borderColor?: string;

    /** Border width */
    borderWidth?: number;

    /** Whether to show status indicator */
    showStatus?: boolean;

    /** Status indicator color */
    statusColor?: string;

    /** Status position */
    statusPosition?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';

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
