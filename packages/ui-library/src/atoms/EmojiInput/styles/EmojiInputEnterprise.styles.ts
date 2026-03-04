/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { EmojiInputSize, EmojiInputVariant } from '../interfaces/IEmojiInputEnterprise';

/**
 * Creates emoji input wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {EmojiInputVariant} variant - Input variant
 * @param {EmojiInputSize} size - Input size
 * @returns {string} CSS string for styling
 */
export const createEmojiInputWrapperStyles = (
    theme: ThemeTokens,
    variant: EmojiInputVariant = 'default',
    size: EmojiInputSize = 'md'
): string => {
    const sizeStyles = getEmojiInputSizeStyles(theme, size);
    const variantStyles = getEmojiInputVariantStyles(theme, variant);

    return css`
        display: flex;
        align-items: center;
        position: relative;
        width: 100%;
        border-radius: ${theme.radius.md};
        border: ${theme.border.hairline} solid ${theme.colors.border.light};
        background-color: ${variant === 'filled' ? theme.colors.background.secondary : theme.colors.background.primary};
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        ${sizeStyles}
        ${variantStyles}

        &:hover {
            border-color: ${theme.colors.border.medium};
            box-shadow: ${theme.shadows.sm};
        }

        &:focus-within {
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[100]};
            outline: none;
        }

        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            background-color: ${theme.colors.background.tertiary};
            border-color: ${theme.colors.border.light};
        }
    `;
};

/**
 * Creates emoji input internal styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} fontSize - Custom font size
 * @returns {string} CSS string for styling
 */
export const createEmojiInputInternalStyles = (
    theme: ThemeTokens,
    fontSize: number = 15
): string => css`
        flex: 1;
        outline: 0;
        border: none;
        background: transparent;
        color: ${theme.colors.text.primary};
        font-size: ${fontSize}px;
        font-family: ${theme.typography.fontFamily.sans[0]};
        padding: ${theme.spacing.sm};
        width: 100%;
        
        &::placeholder {
            color: ${theme.colors.text.tertiary};
        }
        
        &:focus {
            outline: none;
        }
        
        &:disabled {
            color: ${theme.colors.text.tertiary};
            cursor: not-allowed;
        }
    `;

/**
 * Get size-specific styles for emoji input
 */
const getEmojiInputSizeStyles = (theme: ThemeTokens, size: EmojiInputSize): string => {
    const sizeMap = {
        sm: {
            height: theme.spacing.lg,
            padding: theme.spacing.xs,
            fontSize: theme.typography.fontSize.sm
        },
        md: {
            height: theme.spacing.xl,
            padding: theme.spacing.sm,
            fontSize: theme.typography.fontSize.base
        },
        lg: {
            height: theme.spacing.xl,
            padding: theme.spacing.md,
            fontSize: theme.typography.fontSize.lg
        }
    };

    const styles = sizeMap[size] || sizeMap.md;

    return css`
        height: ${styles.height};
        padding: 0 ${styles.padding};
        font-size: ${styles.fontSize};
    `;
};

/**
 * Get variant-specific styles for emoji input
 */
const getEmojiInputVariantStyles = (theme: ThemeTokens, variant: EmojiInputVariant): string => {
    const variantMap = {
        default: css`
            background-color: ${theme.colors.background.primary};
            border-color: ${theme.colors.border.light};
        `,
        outlined: css`
            background-color: transparent;
            border-color: ${theme.colors.border.medium};
            border-width: ${theme.border.hairline};
        `,
        filled: css`
            background-color: ${theme.colors.background.secondary};
            border-color: ${theme.colors.border.light};
        `
    };

    return variantMap[variant] || variantMap.default;
};

/**
 * Creates responsive styles for emoji input
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createEmojiInputResponsiveStyles = (theme: ThemeTokens): string => css`
    @media (max-width: ${theme.breakpoints.sm}) {
        .emoji-input-responsive {
            height: ${theme.spacing.lg};
            padding: 0 ${theme.spacing.xs};
            font-size: ${theme.typography.fontSize.sm};
        }
    }
`;

/**
 * Creates focus styles for accessibility
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for focus styling
 */
export const createEmojiInputFocusStyles = (theme: ThemeTokens): string => css`
    &:focus-visible {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[100]};
        outline: none;
    }
`;
