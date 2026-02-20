/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates change color styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'increase' | 'decrease' | 'neutral'} type - Change type
 * @returns {string} CSS color value
 */
export const createChangeColor = (theme: ThemeTokens, type: 'increase' | 'decrease' | 'neutral'): string => {
    const colors = {
        increase: '#10b981',
        decrease: '#ef4444',
        neutral: theme.colors.text.secondary
    };

    return colors[type];
};

/**
 * Gets trend icon for metric
 * @param {'up' | 'down' | 'stable'} trend - Trend direction
 * @returns {string} Icon emoji
 */
export const getTrendIcon = (trend: 'up' | 'down' | 'stable'): string => {
    const icons = {
        up: '📈',
        down: '📉',
        stable: '➡️'
    };

    return icons[trend];
};

/**
 * Creates card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Card configuration options
 * @param {'default' | 'compact' | 'detailed'} options.variant - Card variant
 * @param {'sm' | 'md' | 'lg'} options.size - Card size
 * @param {'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray'} options.color - Card color
 * @param {boolean} options.interactive - Whether card is interactive
 * @param {boolean} options.hovered - Whether card is hovered
 * @returns {string} CSS string for card styling
 */
export const createCardStyles = (
    theme: ThemeTokens,
    options: {
        variant?: 'default' | 'compact' | 'detailed';
        size?: 'sm' | 'md' | 'lg';
        color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray';
        interactive?: boolean;
        hovered?: boolean;
    } = {}
): string => {
    const {
        variant = 'default',
        size = 'md',
        color = 'blue',
        interactive = false,
        hovered = false
    } = options;

    const sizeStyles = {
        sm: theme.spacing.md,
        md: theme.spacing.lg,
        lg: theme.spacing.xl
    };

    const colorStyles = {
        blue: theme.colors.brand?.[500] || '#3b82f6',
        green: '#10b981',
        red: '#ef4444',
        yellow: '#f59e0b',
        purple: '#8b5cf6',
        gray: theme.colors.border.medium
    };

    return css`
    background-color: ${theme.colors.background.primary};
    border-radius: ${theme.radius.lg};
    box-shadow: ${theme.shadows.sm};
    padding: ${sizeStyles[size]};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    border-left: ${variant === 'compact' ? 'none' : `${theme.border.md} solid ${colorStyles[color]}`};
    
    ${interactive && css`
      cursor: pointer;
      
      ${hovered && css`
        box-shadow: ${theme.shadows.lg};
        transform: scale(1.02);
      `}
    `}
    
    &:hover {
      ${interactive && css`
        box-shadow: ${theme.shadows.md};
      `}
    }
  `;
};

/**
 * Creates value styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'sm' | 'md' | 'lg'} size - Value size
 * @returns {string} CSS string for value styling
 */
export const createValueStyles = (
    theme: ThemeTokens,
    size: 'sm' | 'md' | 'lg'
): string => {
    const sizeStyles = {
        sm: css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.bold};
    `,
        md: css`
      font-size: ${theme.typography.fontSize['2xl']};
      font-weight: ${theme.typography.fontWeight.bold};
    `,
        lg: css`
      font-size: ${theme.typography.fontSize['3xl']};
      font-weight: ${theme.typography.fontWeight.bold};
    `
    };

    return sizeStyles[size];
};

/**
 * Creates label styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'sm' | 'md' | 'lg'} size - Label size
 * @returns {string} CSS string for label styling
 */
export const createLabelStyles = (
    theme: ThemeTokens,
    size: 'sm' | 'md' | 'lg'
): string => {
    const sizeStyles = {
        sm: css`
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.medium};
    `,
        md: css`
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
    `,
        lg: css`
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.medium};
    `
    };

    return sizeStyles[size];
};

/**
 * Creates loading styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading styling
 */
export const createLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.md};
`;

/**
 * Creates error styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  padding: ${theme.spacing.md};
  color: #ef4444;
  font-size: ${theme.typography.fontSize.sm};
  
  & .error-message {
    color: #f87171;
    font-size: ${theme.typography.fontSize.xs};
    margin-top: ${theme.spacing.xs};
  }
`;
