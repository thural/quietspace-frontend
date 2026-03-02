/**
 * Consolidated Avatar Component Styles
 * 
 * Unified Emotion CSS styles for Avatar component that consolidates
 * all features from atoms/Avatar, components/Avatar, and components/display/Avatar
 * implementations with comprehensive theme integration and enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { AvatarVariant, AvatarSize, IAvatarStyleConfig, AvatarStatus } from '../interfaces/Avatar';

/**
 * Creates comprehensive avatar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarSize} size - Avatar size
 * @param {AvatarVariant} variant - Avatar variant
 * @param {string} radius - Custom border radius
 * @param {string} color - Custom background color
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for avatar styling
 */
export const createAvatarContainerStyles = (
    theme: ThemeTokens,
    size: AvatarSize = 'md',
    variant: AvatarVariant = 'circle',
    radius?: string,
    color?: string,
    config?: IAvatarStyleConfig
): string => {
    const finalSize = getAvatarSize(theme, size);
    const finalRadius = getAvatarRadius(theme, variant, radius);
    const avatarColor = color || config?.backgroundColor || theme.colors.brand[500];
    const showHover = config?.showHover !== false;
    const transitionDuration = config?.transitionDuration || theme.animation.duration.fast;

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
        transition: all ${transitionDuration} ${theme.animation.easing.ease};
        border: ${config?.borderWidth || '0'} solid ${config?.borderColor || 'transparent'};
        cursor: ${config?.showHover ? 'pointer' : 'default'};
        
        ${showHover && css`
            &:hover:not(:disabled) {
                transform: scale(1.05);
                box-shadow: ${theme.shadows.md};
            }
        `}
        
        &:focus-visible {
            outline: 2px solid ${theme.colors.brand[300]};
            outline-offset: 2px;
        }
        
        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
        }
    `;
};

/**
 * Creates avatar image styles using theme tokens
 * @param {string} radius - Border radius value
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for image styling
 */
export const createAvatarImageStyles = (
    radius: string,
    theme: ThemeTokens,
    config?: IAvatarStyleConfig
): string => {
    const transitionDuration = config?.transitionDuration || theme.animation.duration.fast;

    return css`
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: ${radius};
        transition: all ${transitionDuration} ${theme.animation.easing.ease};
        
        &:hover {
            opacity: ${config?.showHover === false ? '1' : '0.9'};
        }
    `;
};

/**
 * Creates avatar placeholder styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Custom placeholder color
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for placeholder styling
 */
export const createAvatarPlaceholderStyles = (
    theme: ThemeTokens,
    color?: string,
    config?: IAvatarStyleConfig
): string => {
    const placeholderColor = color || config?.backgroundColor || theme.colors.brand[500];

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
        user-select: none;
        
        ${config?.showLoading && css`
            position: relative;
            
            &::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                width: 20%;
                height: 20%;
                margin: -10% 0 0 -10%;
                border: 2px solid ${theme.colors.text.inverse};
                border-top-color: transparent;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `}
    `;
};

/**
 * Creates avatar loading state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for loading styling
 */
export const createAvatarLoadingStyles = (
    theme: ThemeTokens,
    config?: IAvatarStyleConfig
): string => css`
    position: relative;
    
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(90deg, 
            transparent, 
            ${theme.colors.background.secondary}, 
            transparent
        );
        animation: shimmer 1.5s infinite;
        border-radius: inherit;
    }
    
    @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
    }
`;

/**
 * Creates avatar error state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for error styling
 */
export const createAvatarErrorStyles = (
    theme: ThemeTokens,
    config?: IAvatarStyleConfig
): string => css`
    background-color: ${theme.colors.semantic.error};
    color: ${theme.colors.text.inverse};
    
    &::after {
        content: '!';
        font-size: 1.2em;
        font-weight: bold;
    }
`;

/**
 * Creates avatar status indicator styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarStatus} status - Avatar status
 * @param {AvatarSize} size - Avatar size
 * @returns {string} CSS string for status indicator
 */
export const createAvatarStatusStyles = (
    theme: ThemeTokens,
    status: AvatarStatus,
    size: AvatarSize = 'md'
): string => {
    const avatarSize = getAvatarSize(theme, size);
    const indicatorSize = `calc(${avatarSize} * 0.25)`;
    const indicatorPosition = `calc(${avatarSize} * 0.75)`;

    const statusColors = {
        online: theme.colors.semantic.success,
        away: theme.colors.semantic.warning,
        offline: theme.colors.neutral[400],
        busy: theme.colors.semantic.error
    };

    const statusColor = statusColors[status] || statusColors.offline;

    return css`
        position: absolute;
        bottom: 0;
        right: 0;
        width: ${indicatorSize};
        height: ${indicatorSize};
        background-color: ${statusColor};
        border: 2px solid ${theme.colors.background.primary};
        border-radius: 50%;
        z-index: 1;
        
        ${status === 'away' && css`
            &::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                width: 60%;
                height: 60%;
                background-color: ${theme.colors.background.primary};
                border-radius: 50%;
                transform: translate(-50%, -50%);
            }
        `}
        
        ${status === 'busy' && css`
            animation: pulse 2s infinite;
        `}
        
        @keyframes pulse {
            0%, 100% {
                opacity: 1;
            }
            50% {
                opacity: 0.5;
            }
        }
    `;
};

/**
 * Creates avatar container with status indicator styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarSize} size - Avatar size
 * @param {AvatarVariant} variant - Avatar variant
 * @param {string} radius - Custom border radius
 * @param {string} color - Custom background color
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @param {AvatarStatus} status - Avatar status
 * @param {boolean} showStatus - Whether to show status indicator
 * @returns {string} CSS string for avatar styling
 */
export const createAvatarContainerWithStatusStyles = (
    theme: ThemeTokens,
    size: AvatarSize = 'md',
    variant: AvatarVariant = 'circle',
    radius?: string,
    color?: string,
    config?: IAvatarStyleConfig,
    status?: AvatarStatus,
    showStatus?: boolean
): string => {
    const containerStyles = createAvatarContainerStyles(theme, size, variant, radius, color, config);
    const statusStyles = showStatus && status ? createAvatarStatusStyles(theme, status, size) : '';

    return css`
        ${containerStyles}
        position: relative;
        
        .avatar-status-indicator {
            ${statusStyles}
        }
    `;
};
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

    return radiusMap[variant as keyof typeof radiusMap] || radiusMap.circle;
};

/**
 * Creates comprehensive avatar styles combining all features
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarSize} size - Avatar size
 * @param {AvatarVariant} variant - Avatar variant
 * @param {string} radius - Custom border radius
 * @param {string} color - Custom background color
 * @param {IAvatarStyleConfig} config - Style configuration options
 * @returns {string} Complete CSS string for avatar styling
 */
export const createAvatarStyles = (
    theme: ThemeTokens,
    size: AvatarSize = 'md',
    variant: AvatarVariant = 'circle',
    radius?: string,
    color?: string,
    config?: IAvatarStyleConfig
): string => {
    const containerStyles = createAvatarContainerStyles(theme, size, variant, radius, color, config);
    const imageStyles = createAvatarImageStyles(getAvatarRadius(theme, variant, radius), theme, config);
    const placeholderStyles = createAvatarPlaceholderStyles(theme, color, config);
    const loadingStyles = config?.showLoading ? createAvatarLoadingStyles(theme, config) : '';
    const errorStyles = createAvatarErrorStyles(theme, config);

    return css`
        ${containerStyles}
        
        .avatar-image {
            ${imageStyles}
        }
        
        .avatar-placeholder {
            ${placeholderStyles}
        }
        
        .avatar-loading {
            ${loadingStyles}
        }
        
        .avatar-error {
            ${errorStyles}
        }
    `;
};

/**
 * Responsive avatar styles for different breakpoints
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AvatarSize} size - Avatar size
 * @returns {string} Responsive CSS string
 */
export const createAvatarResponsiveStyles = (theme: ThemeTokens, size: AvatarSize): string => {
    const responsiveSizeMap = {
        xs: { sm: '32px', md: '40px' },
        sm: { sm: '40px', md: '48px' },
        md: { sm: '48px', md: '56px' },
        lg: { sm: '56px', md: '64px' },
        xl: { sm: '64px', md: '80px' }
    };

    const baseSize = getAvatarSize(theme, size);
    const responsiveSizes = responsiveSizeMap[size as keyof typeof responsiveSizeMap] || responsiveSizeMap.md;

    return css`
        width: ${baseSize};
        height: ${baseSize};
        
        @media (max-width: ${theme.breakpoints.sm}) {
            width: ${responsiveSizes.sm};
            height: ${responsiveSizes.sm};
            font-size: calc(${responsiveSizes.sm} * 0.4);
        }
        
        @media (min-width: ${theme.breakpoints.md}) {
            width: ${responsiveSizes.md};
            height: ${responsiveSizes.md};
            font-size: calc(${responsiveSizes.md} * 0.4);
        }
    `;
};
