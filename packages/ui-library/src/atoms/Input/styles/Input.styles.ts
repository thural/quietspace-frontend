/**
 * Input Component Styles
 * 
 * Emotion CSS styles for the Input component with various states.
 */

import { css, SerializedStyles } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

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
    // Size-based padding
    const sizePadding = {
        sm: '8px 12px',
        md: '12px 16px',
        lg: '16px 20px'
    };

    // Size-based font size
    const sizeFontSize = {
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg
    };

    return css`
        padding: ${sizePadding[size]};
        font-size: ${sizeFontSize[size]};
        border: ${theme.border.hairline} solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        background: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        
        &:hover:not(:disabled) {
            border-color: ${theme.colors.border.dark};
        }
        
        ${options?.error && css`
            border-color: ${theme.colors.semantic.error};
            box-shadow: 0 0 0 3px ${theme.colors.semantic.error}20;
        `}
        
        ${options?.disabled && css`
            opacity: 0.6;
            cursor: not-allowed;
            background-color: ${theme.colors.background.tertiary};
        `}
        
        &:focus:not(:disabled) {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
        }
        
        ${options?.multiline && css`
            min-height: 100px;
            resize: vertical;
        `}
    `;
};
