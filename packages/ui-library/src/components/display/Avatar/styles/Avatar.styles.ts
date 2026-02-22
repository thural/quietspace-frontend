/**
 * Avatar Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for Avatar component following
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
 * Avatar variant type
 */
type AvatarVariant = 'circle' | 'square' | 'rounded';

/**
 * Avatar size type
 */
type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;

/**
 * Creates avatar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarSize} size - Avatar size
 * @param {AvatarVariant} variant - Avatar variant
 * @param {string} radius - Custom border radius
 * @param {string} color - Custom background color
 * @returns {string} CSS string for avatar styling
 */
export const createAvatarContainerStyles = (
    theme: ThemeTokens,
    size: AvatarSize = 'md',
    variant: AvatarVariant = 'circle',
    radius?: string,
    color?: string
): string => {
    const finalSize = getAvatarSize(theme, size);
    const finalRadius = getAvatarRadius(theme, variant, radius);
    const avatarColor = color || theme.colors.brand[500];

    return css`
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${finalSize};
        height: ${finalSize};
        border-radius: ${finalRadius};
        background-color: ${avatarColor};
        color: ${theme.colors.text.inverse};
        font-weight: ${theme.typography.fontWeight.medium};
        font-size: calc(${finalSize} * 0.4);
        font-family: ${theme.typography.fontFamily.sans.join(', ')};
        overflow: hidden;
        position: relative;
        transition: all 0.2s ease;
        
        &:hover {
            transform: scale(1.05);
            box-shadow: ${theme.shadows.md};
        }
    `;
};

/**
 * Creates avatar image styles using theme tokens
 * @param {string} radius - Border radius value
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for image styling
 */
export const createAvatarImageStyles = (radius: string, theme: ThemeTokens): string => css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${radius};
    transition: all 0.2s ease;
`;

/**
 * Creates avatar placeholder styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Custom placeholder color
 * @returns {string} CSS string for placeholder styling
 */
export const createAvatarPlaceholderStyles = (theme: ThemeTokens, color?: string): string => {
    const placeholderColor = color || theme.colors.brand[500];

    return css`
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: ${placeholderColor};
        color: ${theme.colors.text.inverse};
        font-weight: ${theme.typography.fontWeight.medium};
        text-transform: uppercase;
        font-family: ${theme.typography.fontFamily.sans.join(', ')};
    `;
};

/**
 * Gets avatar size using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarSize} size - Avatar size
 * @returns {string} Size value in pixels
 */
export const getAvatarSize = (theme: ThemeTokens, size: AvatarSize): string => {
    const sizeMap = {
        xs: '24px',
        sm: '32px',
        md: '40px',
        lg: '48px',
        xl: '64px'
    };

    if (typeof size === 'number') return `${size}px`;
    if (typeof size === 'string' && size in sizeMap) return sizeMap[size as keyof typeof sizeMap];

    return theme.spacing[size as keyof typeof theme.spacing] || sizeMap.md;
};

/**
 * Gets avatar radius using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarVariant} variant - Avatar variant
 * @param {string} radius - Custom radius
 * @returns {string} Radius value
 */
export const getAvatarRadius = (theme: ThemeTokens, variant: AvatarVariant = 'circle', radius?: string): string => {
    if (radius) return theme.radius[radius as keyof typeof theme.radius] || theme.radius.md;

    const radiusMap = {
        circle: '50%',
        square: '0px',
        rounded: theme.radius.md
    };

    return radiusMap[variant] || radiusMap.circle;
};

// Legacy exports for backward compatibility
/** @deprecated Use createAvatarContainerStyles instead */
export const createAvatarContainerStylesLegacy = (theme: ThemeTokens, size: string | number | undefined, variant?: string, radius?: string, color?: string) => {
    const finalSize = getAvatarSize(theme, size as AvatarSize);
    const finalRadius = getAvatarRadius(theme, variant as AvatarVariant, radius);
    const avatarColor = color || theme.colors.brand[500];

    return css`
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${finalSize};
        height: ${finalSize};
        border-radius: ${finalRadius};
        background-color: ${avatarColor};
        color: ${theme.colors.text.inverse};
        font-weight: ${theme.typography.fontWeight.medium};
        font-size: calc(${finalSize} * 0.4);
        font-family: ${theme.typography.fontFamily.sans.join(', ')};
        overflow: hidden;
        position: relative;
        transition: all 0.2s ease;
        
        &:hover {
            transform: scale(1.05);
            box-shadow: ${theme.shadows.md};
        }
    `;
};

/** @deprecated Use createAvatarImageStyles instead */
export const createAvatarImageStylesLegacy = (radius: string, theme: ThemeTokens) => css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${radius};
    transition: all 0.2s ease;
`;

/** @deprecated Use createAvatarPlaceholderStyles instead */
export const createAvatarPlaceholderStylesLegacy = (theme: ThemeTokens, color?: string) => {
    const placeholderColor = color || theme.colors.brand[500];

    return css`
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: ${placeholderColor};
        color: ${theme.colors.text.inverse};
        font-weight: ${theme.typography.fontWeight.medium};
        text-transform: uppercase;
        font-family: ${theme.typography.fontFamily.sans.join(', ')};
    `;
};

/** @deprecated Use getAvatarSize instead */
export const getAvatarSizeLegacy = (theme: ThemeTokens, size: string | number | undefined): string => {
    const sizeMap = {
        xs: '24px',
        sm: '32px',
        md: '40px',
        lg: '48px',
        xl: '64px'
    };

    if (typeof size === 'number') return `${size}px`;
    if (typeof size === 'string' && sizeMap[size as keyof typeof sizeMap]) return sizeMap[size as keyof typeof sizeMap];

    return theme.spacing[size as keyof typeof theme.spacing] || sizeMap.md;
};

/** @deprecated Use getAvatarRadius instead */
export const getAvatarRadiusLegacy = (theme: ThemeTokens, variant?: string, radius?: string): string => {
    if (radius) return theme.radius[radius as keyof typeof theme.radius] || theme.radius.md;

    const radiusMap = {
        circle: '50%',
        square: '0px',
        rounded: theme.radius.md
    };

    return radiusMap[variant as keyof typeof radiusMap] || radiusMap.circle;
};
