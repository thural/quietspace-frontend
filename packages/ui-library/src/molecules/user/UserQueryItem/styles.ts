/**
 * UserQueryItem Component Styles
 * 
 * Provides styling functions for UserQueryItem component
 * using Emotion CSS with comprehensive theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IUserQueryItemStyleConfig } from './interfaces';

/**
 * Create user query item container styles using theme tokens
 */
export const createUserQueryItemContainerStyles = (
    theme: ThemeTokens,
    config?: IUserQueryItemStyleConfig
): string => {
    const { selected = false } = config || {};

    return css`
        display: flex;
        align-items: center;
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        border-radius: ${theme.radius.md};
        cursor: pointer;
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        
        ${selected && css`
            background: ${theme.colors.brand[50]};
            color: ${theme.colors.brand[700]};
        `}
        
        &:hover {
            background: ${theme.colors.background.secondary};
        }
        
        &:active {
            transform: scale(0.98);
        }
    `;
};

/**
 * Create user query item highlight styles using theme tokens
 */
export const createUserQueryItemHighlightStyles = (
    theme: ThemeTokens,
    config?: IUserQueryItemStyleConfig
): string => {
    const { query } = config || {};

    return css`
        background: ${theme.colors.brand[100]};
        color: ${theme.colors.brand[700]};
        padding: 1px 2px;
        border-radius: ${theme.radius.sm};
    `;
};

/**
 * Create user avatar styles using theme tokens
 */
export const createUserQueryItemAvatarStyles = (
    theme: ThemeTokens
): string => {
    return css`
        width: 32px;
        height: 32px;
        border-radius: 50%;
        object-fit: cover;
        margin-right: ${theme.spacing.sm};
    `;
};

/**
 * Create user info container styles using theme tokens
 */
export const createUserQueryItemInfoStyles = (
    theme: ThemeTokens
): string => {
    return css`
        flex: 1;
        min-width: 0;
    `;
};

/**
 * Create user name styles using theme tokens
 */
export const createUserQueryItemNameStyles = (
    theme: ThemeTokens
): string => {
    return css`
        font-size: ${theme.typography.fontSize.base};
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
    `;
};

/**
 * Create user email styles using theme tokens
 */
export const createUserQueryItemEmailStyles = (
    theme: ThemeTokens
): string => {
    return css`
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        margin: 0;
    `;
};

/**
 * Create user role styles using theme tokens
 */
export const createUserQueryItemRoleStyles = (
    theme: ThemeTokens
): string => {
    return css`
        font-size: ${theme.typography.fontSize.xs};
        color: ${theme.colors.text.secondary};
        margin: 0;
    `;
};

/**
 * Create user status indicator styles using theme tokens
 */
export const createUserQueryItemStatusStyles = (
    theme: ThemeTokens
): string => {
    return css`
        width: 6px;
        height: 6px;
        border-radius: 50%;
        margin-left: ${theme.spacing.xs};
    `;
};
