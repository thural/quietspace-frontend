/**
 * Input Component Styles
 * 
 * Emotion CSS styles for Input component with various states.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, SerializedStyles } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';
import {
    getFocusStyles
} from '../../../utils';

/**
 * Create input styles using theme tokens
 */
export const createInputStyles = (
    theme: ThemeTokens,
    size: 'sm' | 'md' | 'lg' = 'md',
    options?: {
        error?: boolean;
        disabled?: boolean;
        multiline?: boolean;
    }
): SerializedStyles => {
    const baseInputStyles = {
        padding: size === 'sm' ? `${theme.spacing.xs} ${theme.spacing.sm}` : size === 'lg' ? `${theme.spacing.md} ${theme.spacing.lg}` : `${theme.spacing.sm} ${theme.spacing.md}`,
        fontSize: size === 'sm' ? theme.typography.fontSize.sm : size === 'lg' ? theme.typography.fontSize.lg : theme.typography.fontSize.base,
        border: `${theme.border.sm} solid ${theme.colors.border.medium}`,
        borderRadius: theme.radius.md,
        backgroundColor: theme.colors.background.primary,
        color: theme.colors.text.primary,
        transition: `all ${theme.animation.duration.normal} ${theme.animation.easing.ease}`,
    };

    return css`
        ${Object.entries(baseInputStyles).map(([property, value]) => `${property}: ${value}`).join('; ')};
        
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
            ${getFocusStyles(theme, 'brand.500')}
        }
    `;
};
