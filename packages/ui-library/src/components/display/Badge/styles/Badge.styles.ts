/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ReactNode } from 'react';
import { ComponentSize } from '../../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Get badge color using theme tokens
 */
export const getBadgeColor = (theme: ThemeTokens, color?: string): string => {
    if (color) {
        // Handle semantic colors
        if (color.startsWith('semantic.')) {
            const semanticKey = color.split('.')[1] as keyof typeof theme.colors.semantic;
            return theme.colors.semantic[semanticKey];
        }
        // Handle brand colors
        if (color.startsWith('brand.')) {
            const brandKey = color.split('.')[1] as unknown as keyof typeof theme.colors.brand;
            return theme.colors.brand[brandKey];
        }
        // Handle other color paths
        const colorPath = color.split('.');
        if (colorPath.length === 2) {
            const [category, shade] = colorPath;
            if (category === 'text' && shade in theme.colors.text) {
                return theme.colors.text[shade as keyof typeof theme.colors.text];
            }
            if (category === 'background' && shade in theme.colors.background) {
                return theme.colors.background[shade as keyof typeof theme.colors.background];
            }
            if (category === 'border' && shade in theme.colors.border) {
                return theme.colors.border[shade as keyof typeof theme.colors.border];
            }
        }
    }
    // Default to brand color from theme
    return theme.colors.brand[500];
};

/**
 * Create badge container styles
 */
export const createBadgeStyles = (
    theme: ThemeTokens,
    variant: 'filled' | 'outline' | 'light',
    color: string,
    size: ComponentSize,
    leftSection?: ReactNode,
    rightSection?: ReactNode
) => {
    const badgeColor = getBadgeColor(theme, color);
    const sizeValue = size || 'md';

    // Size variants using theme spacing tokens
    const gapMap = {
        xs: theme.spacing.xs,
        sm: theme.spacing.sm,
        md: theme.spacing.md,
        lg: theme.spacing.lg,
        xl: theme.spacing.xl
    };
    const paddingMap = {
        xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
        sm: `${theme.spacing.sm} ${theme.spacing.md}`,
        md: `${theme.spacing.sm} ${theme.spacing.lg}`,
        lg: `${theme.spacing.md} ${theme.spacing.xl}`,
        xl: `${theme.spacing.lg} ${theme.spacing.xl}`
    };
    const fontSizeMap = {
        xs: theme.typography.fontSize.xs,
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg,
        xl: theme.typography.fontSize.xl
    };
    const radiusMap = {
        xs: theme.radius.sm,
        sm: theme.radius.sm,
        md: theme.radius.md,
        lg: theme.radius.lg,
        xl: theme.radius.lg
    };

    // Variant styles using theme tokens
    const getBackgroundColor = () => {
        switch (variant) {
            case 'filled':
                return badgeColor;
            case 'outline':
                return 'transparent';
            case 'light':
                return `${badgeColor}15`;
            default:
                return badgeColor;
        }
    };

    const getTextColor = () => {
        switch (variant) {
            case 'filled':
                return theme.colors.text.inverse;
            case 'outline':
                return badgeColor;
            case 'light':
                return badgeColor;
            default:
                return theme.colors.text.inverse;
        }
    };

    const getBorder = () => {
        if (variant === 'outline') {
            return `${theme.border.hairline} solid ${badgeColor}`;
        }
        return 'none';
    };

    return css`
        display: inline-flex;
        align-items: center;
        font-weight: ${theme.typography.fontWeight.medium};
        font-family: ${theme.typography.fontFamily.sans.join(', ')};
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        
        /* Size variants using theme spacing tokens */
        gap: ${gapMap[sizeValue]};
        padding: ${paddingMap[sizeValue]};
        font-size: ${fontSizeMap[sizeValue]};
        border-radius: ${radiusMap[sizeValue]};
        
        /* Variant styles using theme tokens */
        background-color: ${getBackgroundColor()};
        color: ${getTextColor()};
        border: ${getBorder()};
        
        /* Hover states */
        &:hover {
            transform: translateY(-1px);
            box-shadow: ${theme.shadows.sm};
        }
    `;
};
