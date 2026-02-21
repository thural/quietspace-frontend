/**
 * Component Style Utilities
 * 
 * Utility functions for creating component styles using theme tokens.
 * Moved from @quiet-space/core-theming to maintain proper architectural boundaries.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create text input styles using theme tokens
 */
export const createTextInputStyles = (theme: ThemeTokens, options?: {
    error?: boolean;
    disabled?: boolean;
    multiline?: boolean;
}): string => {
    return css`
        width: 100%;
        padding: ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base};
        font-family: ${theme.typography.fontFamily.sans.join(',')};
        color: ${theme.colors.text.primary};
        background: ${theme.colors.background.primary};
        border: 1px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        &::placeholder {
            color: ${theme.colors.text.tertiary};
        }
        
        &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
        }
        
        &:hover:not(:focus) {
            border-color: ${theme.colors.border.dark};
        }
        
        &:disabled {
            background: ${theme.colors.background.tertiary};
            color: ${theme.colors.text.tertiary};
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        ${options?.multiline && css`
            min-height: 120px;
            resize: vertical;
        `}
        
        ${options?.error && css`
            border-color: ${theme.colors.semantic.error};
            box-shadow: 0 0 0 3px ${theme.colors.semantic.error};
        `}
    `;
};

/**
 * Create tabs styles using theme tokens
 */
export const createTabsStyles = (theme: ThemeTokens, variant: 'start' | 'vertical' | 'pills' | 'compact' = 'start') => {
    const baseStyles = css`
        display: flex;
        background-color: ${theme.colors.background.secondary};
        border-radius: ${theme.radius.md};
    `;

    const variantStyles = {
        start: css`
            flex-direction: row;
            border-bottom: 2px solid ${theme.colors.border.medium};
        `,
        vertical: css`
            flex-direction: column;
            border-right: 2px solid ${theme.colors.border.medium};
        `,
        pills: css`
            gap: ${theme.spacing.sm};
            background-color: transparent;
            border-bottom: none;
        `,
        compact: css`
            padding: ${theme.spacing.xxs};
            gap: ${theme.spacing.xxs};
        `
    };

    return css`
        ${baseStyles}
        ${variantStyles[variant]}
    `;
};

/**
 * Create text area styles using theme tokens
 */
export const createTextAreaStyles = (theme: ThemeTokens, options?: {
    error?: boolean;
    disabled?: boolean;
}): string => {
    return css`
        width: 100%;
        padding: ${theme.spacing.md};
        font-family: ${theme.typography.fontFamily.sans.join(',')};
        font-size: ${theme.typography.fontSize.base};
        color: ${theme.colors.text.primary};
        background: ${theme.colors.background.primary};
        border: 1px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        resize: vertical;
        min-height: 120px;
        
        &::placeholder {
            color: ${theme.colors.text.tertiary};
        }
        
        &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
        }
        
        &:hover:not(:focus) {
            border-color: ${theme.colors.border.dark};
        }
        
        &:disabled {
            background: ${theme.colors.background.tertiary};
            color: ${theme.colors.text.tertiary};
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        ${options?.error && css`
            border-color: ${theme.colors.semantic.error};
            box-shadow: 0 0 0 3px ${theme.colors.semantic.error};
        `}
    `;
};

/**
 * Create search input styles using theme tokens
 */
export const createSearchInputStyles = (theme: ThemeTokens) => {
    return css`
        position: relative;
        width: 100%;
        
        .input-field {
            width: 100%;
            padding: ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.base};
            font-family: ${theme.typography.fontFamily.sans.join(',')};
            color: ${theme.colors.text.primary};
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.sm};
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        }
        
        .suggestions-dropdown {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.sm};
            box-shadow: ${theme.shadows.md};
        }
        
        .suggestion-item {
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            cursor: pointer;
            border-bottom: 1px solid ${theme.colors.border.light};
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &:hover {
                background: ${theme.colors.background.secondary};
            }
            
            &:last-child {
                border-bottom: none;
            }
        }
        
        .loading-container {
            position: absolute;
            right: ${theme.spacing.md};
            top: 50%;
            transform: translateY(-50%);
        }
    `;
};

/**
 * Create emoji input styles using theme tokens
 */
export const createEmojiInputStyles = (theme: ThemeTokens) => {
    return css`
        position: relative;
        
        .react-input-emoji--container {
            position: relative;
        }
        
        .input-field {
            width: 100%;
            padding: ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.base};
            font-family: ${theme.typography.fontFamily.sans.join(',')};
            color: ${theme.colors.text.primary};
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.sm};
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
            padding-right: ${theme.spacing.lg};
        }
    `;
};

/**
 * Create segmented control styles using theme tokens
 */
export const createSegmentedControlStyles = (theme: ThemeTokens, variant: 'default' | 'compact' | 'pills' = 'default', _color: string = 'brand.500') => {
    const baseStyles = css`
        display: flex;
        background-color: ${theme.colors.background.secondary};
        border-radius: ${theme.radius.sm};
        gap: ${theme.spacing.sm};
    `;

    const variantStyles = {
        default: css`
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            gap: ${theme.spacing.sm};
        `,
        compact: css`
            padding: ${theme.spacing.xxs};
            gap: ${theme.spacing.xxs};
        `,
        pills: css`
            background-color: transparent;
            gap: ${theme.spacing.sm};
            border-bottom: none;
        `
    };

    return css`
        ${baseStyles}
        ${variantStyles[variant]}
    `;
};

/**
 * Create loading spinner styles using theme tokens
 */
export const createLoadingSpinnerStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeMap = {
        sm: '16px',
        md: '24px',
        lg: '32px'
    };

    return css`
        position: absolute;
        right: ${theme.spacing.md};
        top: 50%;
        transform: translateY(-50%);
        width: ${sizeMap[size]};
        height: ${sizeMap[size]};
        border: 2px solid ${theme.colors.border.medium};
        border-top: ${sizeMap[size]} solid ${theme.colors.brand[500]};
        border-radius: 50%;
        background: linear-gradient(
            to bottom,
            ${theme.colors.brand[400]},
            ${theme.colors.brand[600]}
        );
        animation: spin 1.5s infinite linear;
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
};

/**
 * Create post list styles using theme tokens
 */
export const createPostListStyles = (theme: ThemeTokens) => {
    return css`
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.md};
        
        .post-item {
            padding: ${theme.spacing.md};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
            
            &:hover {
                background: ${theme.colors.background.secondary};
                transform: translateY(-2px);
                box-shadow: ${theme.shadows.lg};
            }
        }
        
        .post-skeleton {
            padding: ${theme.spacing.md};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.secondary};
            background-size: 200% 100%;
            background-position: -200% 0;
            animation: loading 1.5s infinite;
            
            @keyframes loading {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 100%; }
            }
        }
        
        .post-loading {
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.md};
            width: 100%;
            
            .spinner {
                align-self: center;
            }
        }
        
        .post-empty {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: ${theme.spacing.md};
            width: 100%;
            padding: ${theme.spacing.lg};
        }
    `;
};

/**
 * Create post card styles using theme tokens
 */
export const createPostCardStyles = (theme: ThemeTokens) => {
    return css`
        padding: ${theme.spacing.md};
        border-radius: ${theme.radius.md};
        background: ${theme.colors.background.primary};
        border: 1px solid ${theme.colors.border.light};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        .post-header {
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.xs};
            margin-bottom: ${theme.spacing.md};
            
            .author {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.xs};
                
                .avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: ${theme.colors.background.tertiary};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: ${theme.typography.fontWeight.bold};
                    color: ${theme.colors.text.inverse};
                }
                
                .author-info {
                    display: flex;
                    flex-direction: column;
                    gap: ${theme.spacing.xs};
                }
                
                .author-name {
                    font-size: ${theme.typography.fontSize.sm};
                    font-weight: ${theme.typography.fontWeight.medium};
                    color: ${theme.colors.text.primary};
                }
                
                .author-meta {
                    font-size: ${theme.typography.fontSize.xs};
                    color: ${theme.colors.text.tertiary};
                }
            }
        }
        
        .post-content {
            margin-bottom: ${theme.spacing.md};
            
            p {
                line-height: ${theme.typography.lineHeight.normal};
                color: ${theme.colors.text.primary};
                margin-bottom: ${theme.spacing.sm};
            }
        }
        
        .post-meta {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            margin-top: ${theme.spacing.sm};
            
            .timestamp {
                font-size: ${theme.typography.fontSize.xs};
                color: ${theme.colors.text.tertiary};
            }
        }
    `;
};
