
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

/**
 * Creates container styles for layout sections
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Container configuration
 * @param {'default' | 'compact' | 'detailed'} options.variant - Container variant
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (
  theme: ThemeTokens,
  options: {
    variant?: 'default' | 'compact' | 'detailed';
  } = {}
): string => {
  const { variant = 'default' } = options;

  const variantStyles = {
    default: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
    `,
    compact: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
    `,
    detailed: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
    `
  };

  return variantStyles[variant];
};

/**
 * Creates header styles for metric card headers
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

/**
 * Creates icon container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Icon configuration
 * @param {'header' | 'inline'} options.placement - Icon placement
 * @param {'sm' | 'md' | 'lg'} options.size - Icon size
 * @returns {string} CSS string for icon styling
 */
export const createIconStyles = (
  theme: ThemeTokens,
  options: {
    placement?: 'header' | 'inline';
    size?: 'sm' | 'md' | 'lg';
  } = {}
): string => {
  const { placement = 'header', size = 'md' } = options;

  const sizeStyles = {
    sm: css`font-size: ${theme.typography.fontSize.sm};`,
    md: css`font-size: ${theme.typography.fontSize.lg};`,
    lg: css`font-size: ${theme.typography.fontSize['2xl']};`
  };

  const placementStyles = {
    header: css`
      ${sizeStyles[size]}
    `,
    inline: css`
      ${sizeStyles[size]}
      margin-right: ${theme.spacing.xs};
    `
  };

  return placementStyles[placement];
};

/**
 * Creates content group styles for metric content sections
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Content configuration
 * @param {'horizontal' | 'vertical'} options.direction - Content direction
 * @param {boolean} options.centered - Whether content should be centered
 * @returns {string} CSS string for content styling
 */
export const createContentGroupStyles = (
  theme: ThemeTokens,
  options: {
    direction?: 'horizontal' | 'vertical';
    centered?: boolean;
  } = {}
): string => {
  const { direction = 'vertical', centered = false } = options;

  return css`
    display: flex;
    ${direction === 'horizontal' ? css`
      align-items: center;
      gap: ${theme.spacing.sm};
    ` : css`
      flex-direction: column;
      gap: ${theme.spacing.xs};
    `}
    ${centered && css`
      align-items: center;
    `}
  `;
};

/**
 * Creates description styles for metric descriptions
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for description styling
 */
export const createDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary || '#6b7280'};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates change indicator styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for change styling
 */
export const createChangeIndicatorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates compact label styles for compact variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for compact label styling
 */
export const createCompactLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary || '#6b7280'};
`;

/**
 * Creates compact value styles for compact variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for compact value styling
 */
export const createCompactValueStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
`;

/**
 * Creates detailed header styles for detailed variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for detailed header styling
 */
export const createDetailedHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
