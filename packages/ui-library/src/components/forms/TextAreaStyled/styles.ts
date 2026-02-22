/**
 * TextAreaStyled Component Styles
 * 
 * Provides styling functions for the TextAreaStyled component
 * using Emotion CSS with comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ITextAreaStyleConfig, TextAreaStyledVariant, TextAreaStyledSize } from './interfaces';

/**
 * Create textarea wrapper styles using theme tokens
 */
export const createTextAreaWrapperStyles = (
    theme: ThemeTokens,
    config?: ITextAreaStyleConfig
): string => {
    const { variant = 'default', size = 'md', disabled = false, error = false } = config || {};

    return css`
        position: relative;
        display: flex;
        flex-direction: column;
        opacity: ${disabled ? 0.6 : 1};
        
        ${error && css`
            color: ${theme.colors.semantic.error};
        `}
    `;
};

/**
 * Create textarea field styles using theme tokens
 */
export const createTextAreaFieldStyles = (
    theme: ThemeTokens,
    config?: ITextAreaStyleConfig
): string => {
    const { variant = 'default', size = 'md', disabled = false, focused = false } = config || {};

    return css`
        width: 100%;
        min-height: 80px;
        resize: vertical;
        outline: none;
        box-sizing: border-box;
        border-radius: ${theme.radius.md};
        padding: ${(() => {
            const paddingMap = {
                xs: `${theme.spacing.sm} ${theme.spacing.md}`,
                sm: `${theme.spacing.sm} ${theme.spacing.lg}`,
                md: `${theme.spacing.md} ${theme.spacing.lg}`,
                lg: `${theme.spacing.lg} ${theme.spacing.xl}`,
                xl: `${theme.spacing.xl} ${theme.spacing.xxl}`
            };
            return (paddingMap as any)[size];
        })()};
        font-size: ${theme.typography.fontSize.base};
        font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
        font-weight: ${theme.typography.fontWeight.normal};
        line-height: ${theme.typography.lineHeight.normal};
        color: ${theme.colors.text.primary};
        background: ${(() => {
            if (error) return theme.colors.semantic.error;
            if (variant === 'outlined') return theme.colors.background.primary;
            if (variant === 'filled') return theme.colors.background.tertiary;
            return theme.colors.background.primary;
        })()};
        border: ${(() => {
            if (error) return `${theme.border.sm} solid ${theme.colors.semantic.error}`;
            if (variant === 'outlined') return `${theme.border.sm} solid ${theme.colors.border.medium}`;
            if (variant === 'filled') return 'none';
            return `${theme.border.sm} solid ${theme.colors.border.medium}`;
        })()};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
        }
        
        &:hover:not(:disabled) {
            border-color: ${theme.colors.brand[400]};
        }
        
        &:disabled {
            background: ${theme.colors.background.tertiary};
            border-color: ${theme.colors.border.light};
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        /* Responsive design */
        @media (max-width: ${theme.breakpoints.sm}) {
            padding: ${(() => {
                const paddingMap = {
                    xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
                    md: `${theme.spacing.sm} ${theme.spacing.md}`,
                    lg: `${theme.spacing.md} ${theme.spacing.lg}`,
                    xl: `${theme.spacing.lg} ${theme.spacing.xl}`
                };
                return (paddingMap as any)[size];
            })()};
            font-size: ${theme.typography.fontSize.sm};
        }
    `;
};

/**
 * Create textarea label styles using theme tokens
 */
export const createTextAreaLabelStyles = (
    theme: ThemeTokens,
    config?: ITextAreaStyleConfig
): string => {
    const { size = 'md', error = false } = config || {};

    return css`
        font-size: ${(() => {
            const fontSizeMap = {
                xs: theme.typography.fontSize.xs,
                sm: theme.typography.fontSize.sm,
                md: theme.typography.fontSize.sm,
                lg: theme.typography.fontSize.base,
                xl: theme.typography.fontSize.base
            };
            return (fontSizeMap as any)[size];
        })()};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${error ? theme.colors.semantic.error : theme.colors.text.secondary};
        margin-bottom: ${theme.spacing.xs};
        user-select: none;
    `;
};
