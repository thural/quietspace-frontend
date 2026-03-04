/**
 * Switch Component Styles
 * 
 * Provides styling functions for the Switch component
 * using Emotion CSS with comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ISwitchStyleConfig, SwitchSize } from './interfaces';

/**
 * Create switch input styles using theme tokens
 */
export const createSwitchInputStyles = (): string => {
    return css`
        position: absolute;
        opacity: 0;
        cursor: pointer;
        height: 0;
        width: 0;
    `;
};

/**
 * Create switch track styles using theme tokens
 */
export const createSwitchTrackStyles = (
    theme: ThemeTokens,
    config?: ISwitchStyleConfig
): string => {
    const { checked = false, size = 'md' } = config || {};

    return css`
        position: relative;
        width: ${(() => {
            const widthMap = {
                sm: theme.spacing.xxl,
                md: theme.spacing['5xl'],
                lg: theme.spacing['3xl']
            };
            return (widthMap as any)[size];
        })()};
        height: ${(() => {
            const heightMap = {
                sm: theme.spacing.lg,
                md: theme.spacing.xxl,
                lg: theme.spacing.xl
            };
            return (heightMap as any)[size];
        })()};
        background: ${checked ? theme.colors.brand[500] : theme.colors.border.medium};
        border-radius: ${theme.radius.full};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        cursor: pointer;
        
        &:hover {
            background: ${checked ? theme.colors.brand[600] : theme.colors.border.dark};
        }
    `;
};

/**
 * Create switch thumb styles using theme tokens
 */
export const createSwitchThumbStyles = (
    theme: ThemeTokens,
    config?: ISwitchStyleConfig
): string => {
    const { checked = false, size = 'md' } = config || {};

    return css`
        position: absolute;
        top: 50%;
        transform: translateY(-50%) translateX(${checked ?
            (() => {
                const translateMap = {
                    sm: theme.spacing.md,
                    md: theme.spacing.xl,
                    lg: theme.spacing.lg
                };
                return (translateMap as any)[size];
            })() : 
            (() => {
                const translateMap = {
                    sm: theme.spacing.xs,
                    md: theme.spacing.sm,
                    lg: theme.spacing.sm
                };
                return (translateMap as any)[size];
            })()
        });
        width: ${(() => {
            const widthMap = {
                sm: theme.spacing.md,
                md: theme.spacing.lg,
                lg: theme.spacing.md
            };
            return (widthMap as any)[size];
        })()};
        height: ${(() => {
            const heightMap = {
                sm: theme.spacing.md,
                md: theme.spacing.lg,
                lg: theme.spacing.md
            };
            return (heightMap as any)[size];
        })()};
        background: ${theme.colors.background.primary};
        border-radius: ${theme.radius.full};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        box-shadow: ${theme.shadows.sm};
    `;
};

/**
 * Create switch container styles using theme tokens
 */
export const createSwitchContainerStyles = (
    theme: ThemeTokens,
    config?: ISwitchStyleConfig
): string => {
    const { size = 'md', disabled = false } = config || {};

    return css`
        display: inline-flex;
        align-items: center;
        gap: ${(() => {
            const gapMap = {
                sm: theme.spacing.xs,
                md: theme.spacing.sm,
                lg: theme.spacing.sm
            };
            return (gapMap as any)[size];
        })()};
        cursor: ${disabled ? 'not-allowed' : 'pointer'};
        opacity: ${disabled ? 0.6 : 1};
    `;
};

/**
 * Create switch label styles using theme tokens
 */
export const createSwitchLabelStyles = (
    theme: ThemeTokens,
    config?: ISwitchStyleConfig
): string => {
    const { size = 'md' } = config || {};

    return css`
        font-size: ${(() => {
            const fontSizeMap = {
                sm: theme.typography.fontSize.xs,
                md: theme.typography.fontSize.sm,
                lg: theme.typography.fontSize.base
            };
            return (fontSizeMap as any)[size];
        })()};
        color: ${theme.colors.text.primary};
        user-select: none;
        font-weight: ${theme.typography.fontWeight.normal};
    `;
};
