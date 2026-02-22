/**
 * Badge Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for Badge component with responsive design.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../types';

/**
 * Badge size variants
 */
type BadgeVariant = 'filled' | 'outline' | 'light';

/**
 * Badge color types
 */
type BadgeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'gray';

/**
 * Gets appropriate color for the badge
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgeColor} color - Color variant for the badge
 * @returns {string} Color value for the badge
 */
const getBadgeColor = (theme: ThemeTokens, color: BadgeColor): string => {
    switch (color) {
        case 'secondary':
            return theme.colors.text.secondary;
        case 'success':
            return theme.colors.semantic.success;
        case 'warning':
            return theme.colors.semantic.warning;
        case 'error':
            return theme.colors.semantic.error;
        case 'info':
            return theme.colors.semantic.info;
        case 'gray':
            return theme.colors.text.tertiary;
        default:
            return theme.colors.brand[500];
    }
};

/**
 * Creates badge container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgeVariant} variant - Badge variant (default: 'filled')
 * @param {BadgeColor} color - Badge color (default: 'primary')
 * @param {ComponentSize} size - Badge size (default: 'md')
 * @param {boolean} hasLeftSection - Whether badge has left section (default: false)
 * @param {boolean} hasRightSection - Whether badge has right section (default: false)
 * @returns {string} CSS string for badge container styling
 */
export const createBadgeStyles = (
    theme: ThemeTokens,
    variant: BadgeVariant = 'filled',
    color: BadgeColor = 'primary',
    size: ComponentSize = 'md',
    hasLeftSection: boolean = false,
    hasRightSection: boolean = false
): string => {
    const badgeColor = getBadgeColor(theme, color);

    // Size variants using theme spacing tokens
    const gapMap: Record<ComponentSize, string> = {
        xs: theme.spacing.xs,
        sm: theme.spacing.sm,
        md: theme.spacing.sm,
        lg: theme.spacing.md,
        xl: theme.spacing.md
    };

    const paddingMap: Record<ComponentSize, string> = {
        xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
        sm: `${theme.spacing.sm} ${theme.spacing.md}`,
        md: `${theme.spacing.sm} ${theme.spacing.lg}`,
        lg: `${theme.spacing.md} ${theme.spacing.xl}`,
        xl: `${theme.spacing.lg} ${theme.spacing.xxl}`
    };

    const fontSizeMap: Record<ComponentSize, string> = {
        xs: theme.typography.fontSize.xs,
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg,
        xl: theme.typography.fontSize.xl
    };

    const radiusMap: Record<ComponentSize, string> = {
        xs: theme.radius.sm,
        sm: theme.radius.sm,
        md: theme.radius.md,
        lg: theme.radius.lg,
        xl: theme.radius.lg
    };

    // Variant styles using theme tokens
    const getBackgroundColor = (): string => {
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

    const getTextColor = (): string => {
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

    const getBorder = (): string => {
        if (variant === 'outline') {
            return `${theme.border.sm} solid ${badgeColor}`;
        }
        return 'none';
    };

    return css`
    display: inline-flex;
    align-items: center;
    font-weight: ${theme.typography.fontWeight.medium};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    cursor: default;
    white-space: nowrap;
    
    /* Size variants using theme spacing tokens */
    gap: ${hasLeftSection || hasRightSection ? gapMap[size] : '0'};
    padding: ${paddingMap[size]};
    font-size: ${fontSizeMap[size]};
    border-radius: ${radiusMap[size]};
    
    /* Variant styles using theme tokens */
    background-color: ${getBackgroundColor()};
    color: ${getTextColor()};
    border: ${getBorder()};
    
    /* Hover states */
    &:hover {
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.sm};
    }
    
    /* Focus states */
    &:focus {
      outline: ${theme.border.sm} solid ${badgeColor}33;
      outline-offset: 2px;
    }
    
    /* Disabled state */
    &:disabled,
    &.disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }
  `;
};

/**
 * Creates badge dot indicator styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgeColor} color - Badge color (default: 'primary')
 * @returns {string} CSS string for badge dot styling
 */
export const createBadgeDotStyles = (
    theme: ThemeTokens,
    color: BadgeColor = 'primary'
): string => {
    const dotColor = getBadgeColor(theme, color);

    return css`
    width: 8px;
    height: 8px;
    background: ${dotColor};
    border-radius: 50%;
    flex-shrink: 0;
    
    /* Animation for dot badges */
    animation: pulse 2s ease-in-out infinite;
    
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.7;
      }
    }
  `;
};

/**
 * Creates badge count styles for notifications
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {BadgeColor} color - Badge color (default: 'error')
 * @param {ComponentSize} size - Badge size (default: 'sm')
 * @returns {string} CSS string for badge count styling
 */
export const createBadgeCountStyles = (
    theme: ThemeTokens,
    color: BadgeColor = 'error',
    size: ComponentSize = 'sm'
): string => {
    const countColor = getBadgeColor(theme, color);

    const sizeMap: Record<ComponentSize, { minSize: string; fontSize: string }> = {
        xs: { minSize: '16px', fontSize: theme.typography.fontSize.xs },
        sm: { minSize: '18px', fontSize: theme.typography.fontSize.xs },
        md: { minSize: '20px', fontSize: theme.typography.fontSize.sm },
        lg: { minSize: '24px', fontSize: theme.typography.fontSize.base },
        xl: { minSize: '28px', fontSize: theme.typography.fontSize.lg }
    };

    const currentSize = sizeMap[size] || sizeMap.sm;

    return css`
    min-width: ${currentSize.minSize};
    min-height: ${currentSize.minSize};
    background: ${countColor};
    color: ${theme.colors.text.inverse};
    border-radius: ${currentSize.minSize};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-size: ${currentSize.fontSize};
    font-weight: ${theme.typography.fontWeight.bold};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 ${theme.spacing.xs};
    border: 2px solid ${theme.colors.background.primary};
    transform: translate(25%, -25%);
    
    /* Animation for count badges */
    animation: bounceIn 0.3s ease-out;
    
    @keyframes bounceIn {
      0% {
        transform: translate(25%, -25%) scale(0);
      }
      50% {
        transform: translate(25%, -25%) scale(1.1);
      }
      100% {
        transform: translate(25%, -25%) scale(1);
      }
    }
  `;
};

/**
 * Creates badge group styles for multiple badges
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for badge group styling
 */
export const createBadgeGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

// Legacy exports for backward compatibility
/**
 * @deprecated Use createBadgeStyles instead
 */
export const createStyles = createBadgeStyles;
