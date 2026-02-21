/** @jsxImportSource @emotion/css */

/**
 * Unified Avatar Component Styles
 * 
 * Consolidates styling from both Avatar implementations
 * to provide comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create avatar container styles with comprehensive theme support
 */
export const createAvatarContainerStyles = (
    theme: ThemeTokens,
    size: string,
    variant: string,
    radius?: string,
    color?: string
) => css`
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${size};
    height: ${size};
    border-radius: ${radius ? theme.radius[radius as keyof typeof theme.radius] || theme.radius.md :
        variant === 'circle' ? '50%' :
            variant === 'square' ? '0' :
                theme.radius.md};
    background-color: ${color ? (theme.colors as any)[color] || theme.colors.brand[500] : theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    font-weight: ${theme.typography.fontWeight.medium};
    font-size: calc(${size} * 0.4);
    font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
    overflow: hidden;
    position: relative;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
        transform: scale(1.05);
        box-shadow: ${theme.shadows.md};
    }
`;

/**
 * Create avatar image styles with proper object-fit
 */
export const createAvatarImageStyles = (
    radius: string,
    theme: ThemeTokens
) => css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${radius};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Create avatar placeholder styles with theme integration
 */
export const createAvatarPlaceholderStyles = (
    theme: ThemeTokens,
    color?: string
) => css`
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${color || theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    font-weight: ${theme.typography.fontWeight.medium};
    text-transform: uppercase;
    font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
    user-select: none;
`;

/**
 * Size mapping utilities
 */
export const AVATAR_SIZE_MAP: Record<string, string> = {
    xs: '24px',
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '64px'
};

/**
 * Get avatar size from theme or fallback
 */
export const getAvatarSize = (theme: ThemeTokens, size?: string | number): string => {
    if (typeof size === 'number') return `${size}px`;
    if (typeof size === 'string') {
        return AVATAR_SIZE_MAP[size] || AVATAR_SIZE_MAP.md;
    }
    return theme.spacing.md;
};

/**
 * Get avatar radius from variant and custom radius
 */
export const getAvatarRadius = (
    theme: ThemeTokens,
    variant?: string,
    radius?: string
): string => {
    if (radius) return theme.radius[radius as keyof typeof theme.radius] || theme.radius.md;

    const radiusMap: Record<string, keyof typeof theme.radius> = {
        circle: 'round',
        square: 'none',
        rounded: 'md'
    };
    return theme.radius[radiusMap[variant || 'circle']] || theme.radius.round;
};
