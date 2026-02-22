/**
 * CheckBox Component Styles
 * 
 * Provides styling functions for the CheckBox component
 * using Emotion CSS with comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ICheckBoxStyleConfig, CheckBoxSize } from './interfaces';

/**
 * Create checkbox wrapper styles using theme tokens
 */
export const createCheckBoxWrapperStyles = (
    theme: ThemeTokens,
    config?: ICheckBoxStyleConfig
): string => {
    const { size = 'md', disabled = false, error = false } = config || {};

    return css`
        display: inline-flex;
        align-items: center;
        gap: ${(() => {
            const gapMap = {
                xs: theme.spacing.xs,
                sm: theme.spacing.sm,
                md: theme.spacing.sm,
                lg: theme.spacing.md,
                xl: theme.spacing.lg
            };
            return (gapMap as any)[size];
        })()};
        opacity: ${disabled ? 0.6 : 1};
        cursor: ${disabled ? 'not-allowed' : 'pointer'};
        
        ${error && css`
            color: ${theme.colors.semantic.error};
        `}
    `;
};

/**
 * Create checkbox input styles using theme tokens
 */
export const createCheckBoxInputStyles = (
    theme: ThemeTokens,
    config?: ICheckBoxStyleConfig
): string => {
    const { size = 'md', checked = false, focused = false, error = false } = config || {};

    return css`
        appearance: none;
        width: ${(() => {
            const widthMap = {
                xs: theme.spacing.md,
                sm: theme.spacing.lg,
                md: theme.spacing.xl,
                lg: theme.spacing.xxl,
                xl: theme.spacing['3xl']
            };
            return (widthMap as any)[size];
        })()};
        height: ${(() => {
            const heightMap = {
                xs: theme.spacing.md,
                sm: theme.spacing.lg,
                md: theme.spacing.xl,
                lg: theme.spacing.xxl,
                xl: theme.spacing['3xl']
            };
            return (heightMap as any)[size];
        })()};
        border: ${theme.border.sm} solid ${(() => {
            if (error) return theme.colors.semantic.error;
            if (checked) return theme.colors.brand[500];
            return theme.colors.border.medium;
        })()};
        border-radius: ${theme.radius.sm};
        background: ${checked ? theme.colors.brand[500] : theme.colors.background.primary};
        cursor: pointer;
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        position: relative;
        
        &:checked {
            background: ${theme.colors.brand[500]};
            border-color: ${theme.colors.brand[500]};
            
            &::after {
                content: '✓';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                color: ${theme.colors.background.primary};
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
                font-weight: ${theme.typography.fontWeight.bold};
            }
        }
        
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
        }
    `;
};

/**
 * Create checkbox label styles using theme tokens
 */
export const createCheckBoxLabelStyles = (
    theme: ThemeTokens,
    config?: ICheckBoxStyleConfig
): string => {
    const { size = 'md' } = config || {};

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
        color: ${theme.colors.text.primary};
        user-select: none;
        font-weight: ${theme.typography.fontWeight.normal};
        cursor: pointer;
    `;
};
