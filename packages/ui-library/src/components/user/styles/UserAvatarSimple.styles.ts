/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { UserAvatarSimpleSize } from '../interfaces/IUserAvatarSimple';

/**
 * Creates user avatar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {UserAvatarSimpleSize} size - Avatar size variant
 * @returns {string} CSS string for styling
 */
export const createUserAvatarSimpleContainerStyles = (
    theme: ThemeTokens,
    size: UserAvatarSimpleSize = 'md'
): string => {
    const sizeMap = {
        sm: 32,
        md: 48,
        lg: 64
    };
    const dimensions = sizeMap[size];

    return css`
        width: ${dimensions}px;
        height: ${dimensions}px;
        border-radius: ${theme.radius.full};
        background: ${theme.colors.background.secondary};
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
        border: ${theme.border.hairline} solid ${theme.colors.border.light};
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        overflow: hidden;
        position: relative;

        &:hover {
            transform: scale(1.05);
            box-shadow: ${theme.shadows.md};
        }

        &:focus {
            outline: none;
            box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[200]};
        }

        &:active {
            transform: scale(0.95);
        }
    `;
};

/**
 * Creates user avatar image styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {UserAvatarSimpleSize} size - Avatar size variant
 * @returns {string} CSS string for styling
 */
export const createUserAvatarSimpleImageStyles = (
    theme: ThemeTokens,
    size: UserAvatarSimpleSize = 'md'
): string => {
    const sizeMap = {
        sm: 32,
        md: 48,
        lg: 64
    };
    const dimensions = sizeMap[size];

    return css`
        width: ${dimensions}px;
        height: ${dimensions}px;
        object-fit: cover;
        border-radius: inherit;
        transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    `;
};

/**
 * Creates user avatar text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {UserAvatarSimpleSize} size - Avatar size variant
 * @returns {string} CSS string for styling
 */
export const createUserAvatarSimpleTextStyles = (
    theme: ThemeTokens,
    size: UserAvatarSimpleSize = 'md'
): string => {
    const fontSizeMap = {
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg
    };

    return css`
        font-size: ${fontSizeMap[size]};
        font-weight: ${theme.typography.fontWeight.semibold};
        text-transform: uppercase;
        letter-spacing: 0.05em;
        line-height: 1;
        user-select: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    `;
};

/**
 * Creates responsive styles for user avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createUserAvatarSimpleResponsiveStyles = (theme: ThemeTokens): string => css`
    @media (max-width: ${theme.breakpoints.sm}) {
        .user-avatar-simple-responsive {
            width: 32px;
            height: 32px;
            font-size: ${theme.typography.fontSize.sm};
        }
    }
`;
