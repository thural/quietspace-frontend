/**
 * PassInput Component Styles
 * 
 * Provides styling functions for PassInput component
 * using Emotion CSS with comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IPassInputStyleConfig, PassInputVariant, PassInputSize } from './interfaces';

/**
 * Create password input styles using theme tokens
 */
export const createPassInputStyles = (
    theme: ThemeTokens,
    config?: IPassInputStyleConfig
): string => {
    const { variant = 'default', size = 'md', disabled = false } = config || {};

    return css`
        width: 100%;
        padding: ${(() => {
            const paddingMap = {
                xs: theme.spacing.sm,
                sm: theme.spacing.md,
                md: theme.spacing.md,
                lg: theme.spacing.lg,
                xl: theme.spacing.xl
            };
            return (paddingMap as any)[size];
        })()};
        font-size: ${theme.typography.fontSize.base};
        font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
        color: ${theme.colors.text.primary};
        background: ${(() => {
            if (variant === 'outlined') return theme.colors.background.primary;
            if (variant === 'filled') return theme.colors.background.tertiary;
            return theme.colors.background.primary;
        })()};
        border: ${(() => {
            if (variant === 'outlined') return `${theme.border.sm} solid ${theme.colors.border.medium}`;
            if (variant === 'filled') return 'none';
            return `${theme.border.sm} solid ${theme.colors.border.medium}`;
        })()};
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
        
        /* Responsive design */
        @media (max-width: ${theme.breakpoints.sm}) {
            padding: ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.sm};
        }
    `;
};
