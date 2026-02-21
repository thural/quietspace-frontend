/** @jsxImportSource @emotion/css */

/**
 * Unified Loader Component Styles
 * 
 * Consolidates styling from all three loader implementations
 * to provide comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create loader container styles
 */
export const createLoaderContainerStyles = () => css`
    display: flex;
    align-items: center;
    justify-content: center;
`;

/**
 * Create spinner styles with theme integration
 */
export const createSpinnerStyles = (
    theme: ThemeTokens,
    size: string,
    color: string,
    borderWidth: string
) => css`
    width: ${size};
    height: ${size};
    border: ${borderWidth} solid ${theme.colors.background.secondary};
    border-top: ${borderWidth} solid ${color};
    border-radius: 50%;
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;

/**
 * Size mapping utilities
 */
export const LOADER_SIZE_MAP: Record<string, string> = {
    xs: '16px',
    sm: '24px',
    md: '30px',
    lg: '40px',
    xl: '48px'
};

/**
 * Border width mapping
 */
export const BORDER_WIDTH_MAP: Record<string, string> = {
    thin: '1px',
    normal: '3px',
    thick: '4px'
};

/**
 * Color mapping for semantic colors
 */
export const COLOR_MAP: Record<string, string> = {
    primary: 'brand.500',
    secondary: 'text.secondary',
    success: 'semantic.success',
    error: 'semantic.error',
    warning: 'semantic.warning',
    info: 'brand.300'
};

/**
 * Get loader size from theme or fallback
 */
export const getLoaderSize = (theme: ThemeTokens, size?: string | number): string => {
    if (typeof size === 'number') return `${size}px`;
    if (typeof size === 'string') {
        return LOADER_SIZE_MAP[size] || LOADER_SIZE_MAP.md;
    }
    return theme.spacing.md;
};

/**
 * Get border width from theme or fallback
 */
export const getBorderWidth = (theme: ThemeTokens, borderWidth?: string): string => {
    if (borderWidth && BORDER_WIDTH_MAP[borderWidth]) {
        return BORDER_WIDTH_MAP[borderWidth];
    }
    return BORDER_WIDTH_MAP.normal;
};

/**
 * Get color from theme or fallback
 */
export const getLoaderColor = (theme: ThemeTokens, color?: string): string => {
    if (color && COLOR_MAP[color]) {
        return COLOR_MAP[color];
    }
    if (color) {
        return color;
    }
    return COLOR_MAP.primary;
};
