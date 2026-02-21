/**
 * Avatar Component Styles
 * 
 * Emotion CSS styles for Avatar component with various shapes and sizes.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create avatar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string|number|undefined} size - Avatar size
 * @param {string} [variant] - Avatar variant
 * @param {string} [radius] - Custom radius
 * @param {string} [color] - Custom color
 * @returns {string} CSS string for styling
 */
export const createAvatarContainerStyles = (theme: ThemeTokens, size: string | number | undefined, variant?: string, radius?: string, color?: string): string => {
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
        transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        
        &:hover {
            transform: scale(1.05);
            box-shadow: ${theme.shadows.md};
        }
    `;
};

/**
 * Create avatar image styles using theme tokens
 * @param {string} radius - Border radius value
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createAvatarImageStyles = (radius: string, theme: ThemeTokens): string => css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${radius};
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Create avatar placeholder styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} [color] - Custom color
 * @returns {string} CSS string for styling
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
 * Get avatar size using theme tokens
 */
export const getAvatarSize = (theme: ThemeTokens, size: string | number | undefined): string => {
    const sizeMap = {
        xs: '24px',
        sm: '32px',
        md: '40px',
        lg: '48px',
        xl: '64px'
    };

    if (typeof size === 'number') return theme.spacing[size as unknown as keyof typeof theme.spacing];
    if (typeof size === 'string' && sizeMap[size as keyof typeof sizeMap]) return theme.spacing[sizeMap[size as keyof typeof sizeMap] as unknown as keyof typeof theme.spacing];

    try {
        return theme.spacing.md;
    } catch {
        return theme.spacing.md;
    }
};

/**
 * Get avatar radius using theme tokens
 */
export const getAvatarRadius = (theme: ThemeTokens, variant?: string, radius?: string): string => {
    if (radius) return theme.radius[radius as keyof typeof theme.radius];

    const radiusMap = {
        circle: 'round',
        square: 'none',
        rounded: 'md'
    };

    const radiusVariant = radiusMap[variant as keyof typeof radiusMap] || 'round';
    return theme.radius[radiusVariant as keyof typeof theme.radius];
};
