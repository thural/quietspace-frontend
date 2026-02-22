/**
 * Input Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for Input component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Input size type
 */
type InputSize = 'sm' | 'md' | 'lg';

/**
 * Input options type
 */
type InputOptions = {
    error?: boolean;
    disabled?: boolean;
    multiline?: boolean;
};

/**
 * Creates input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {InputSize} size - Input size variant
 * @param {InputOptions} options - Additional input options
 * @returns {string} CSS string for input styling
 */
export const createInputStyles = (
    theme: ThemeTokens,
    size: InputSize = 'md',
    options?: InputOptions
): string => {
    const padding = size === 'sm' ? `${theme.spacing.xs} ${theme.spacing.sm}` : size === 'lg' ? `${theme.spacing.md} ${theme.spacing.lg}` : `${theme.spacing.sm} ${theme.spacing.md}`;
    const fontSize = size === 'sm' ? theme.typography.fontSize.sm : size === 'lg' ? theme.typography.fontSize.lg : theme.typography.fontSize.base;

    return css`
        padding: ${padding};
        font-size: ${fontSize};
        border: ${theme.border.sm} solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        ${options?.error && css`
            border-color: ${theme.colors.semantic.error};
            box-shadow: 0 0 3px ${theme.colors.semantic.error}20;
        `}
        
        ${options?.disabled && css`
            opacity: 0.6;
            cursor: not-allowed;
            background-color: ${theme.colors.background.tertiary};
        `}
        
        ${options?.multiline && css`
            min-height: 100px;
            resize: vertical;
        `}
        
        &:focus:not(:disabled) {
            outline: 2px solid ${theme.colors.brand[500]};
            outline-offset: 2px;
        }
    `;
};

// Legacy export for backward compatibility
/** @deprecated Use createInputStyles instead */
export const createInputStylesLegacy = (
    theme: ThemeTokens,
    size: InputSize = 'md',
    options?: InputOptions
): string => {
    const padding = size === 'sm' ? `${theme.spacing.xs} ${theme.spacing.sm}` : size === 'lg' ? `${theme.spacing.md} ${theme.spacing.lg}` : `${theme.spacing.sm} ${theme.spacing.md}`;
    const fontSize = size === 'sm' ? theme.typography.fontSize.sm : size === 'lg' ? theme.typography.fontSize.lg : theme.typography.fontSize.base;

    return css`
        padding: ${padding};
        font-size: ${fontSize};
        border: ${theme.border.sm} solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        ${options?.error && css`
            border-color: ${theme.colors.semantic.error};
            box-shadow: 0 0 3px ${theme.colors.semantic.error}20;
        `}
        
        ${options?.disabled && css`
            opacity: 0.6;
            cursor: not-allowed;
            background-color: ${theme.colors.background.tertiary};
        `}
        
        ${options?.multiline && css`
            min-height: 100px;
            resize: vertical;
        `}
        
        &:focus:not(:disabled) {
            outline: 2px solid ${theme.colors.brand[500]};
            outline-offset: 2px;
        }
    `;
};
