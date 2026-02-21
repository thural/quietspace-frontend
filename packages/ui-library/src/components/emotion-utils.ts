/** @jsxImportSource @emotion/css */

/**
 * Emotion CSS Utilities
 * 
 * Utility functions for Emotion CSS integration with ThemeTokens system.
 * Provides Emotion-specific styling functions that work seamlessly with
 * ThemeTokens system and maintain compatibility with existing components.
 */

import { css } from '@emotion/css';
import { ThemeTokens } from '@quiet-space/core-theming';
import {
    LayoutProps,
    FlexProps,
    TypographyProps,
    ComponentVariant,
    ComponentSize
} from './types';
import {
    getSpacing,
    getColor,
    getTypography,
    getRadius,
    getBorderWidth
} from './utils';

/**
 * Create Emotion CSS styles from theme tokens
 */
export const createEmotionStyles = (theme: ThemeTokens) => ({
    // Spacing utilities
    spacing: (value?: string | number) => css`
        ${getSpacing(theme, value)}
    `,

    // Color utilities
    color: (colorPath?: string) => css`
        color: ${getColor(theme, colorPath)};
    `,
    backgroundColor: (colorPath?: string) => css`
        background-color: ${getColor(theme, colorPath)};
    `,

    // Typography utilities
    fontSize: (size?: string) => css`
        font-size: ${getTypography(theme, `fontSize.${size}`)};
    `,
    fontWeight: (weight?: string) => css`
        font-weight: ${getTypography(theme, `fontWeight.${weight}`)};
    `,
    fontFamily: (family?: string) => css`
        font-family: ${getTypography(theme, `fontFamily.${family}`)};
    `,
    lineHeight: (height?: string) => css`
        line-height: ${getTypography(theme, `lineHeight.${height}`)};
    `,

    // Radius utilities
    borderRadius: (size?: string) => css`
        border-radius: ${getRadius(theme, size)};
    `,

    // Border utilities
    borderWidth: (size?: string) => css`
        border-width: ${getBorderWidth(theme, size)};
    `,

    // Shadow utilities
    shadow: (type?: string) => css`
        ${theme.shadows[type as keyof typeof theme.shadows] || theme.shadows.md}
    `,

    // Transition utilities
    transition: (
        properties: string = 'all',
        duration?: string,
        easing?: string
    ) => css`
        ${properties} ${duration || theme.animation.duration.normal} ${easing || theme.animation.easing.ease}
    `,
});

export default createEmotionStyles;
