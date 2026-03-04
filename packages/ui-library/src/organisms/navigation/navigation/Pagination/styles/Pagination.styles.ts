/**
 * Pagination Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Pagination component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates pagination container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Pagination size variant
 * @returns {string} CSS string for pagination container styling
 */
export const createPaginationContainerStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${getPaginationGap(theme, size)};
  padding: ${getPaginationPadding(theme, size)};
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  box-shadow: ${theme.shadows.sm};
`;

/**
 * Get pagination gap based on size
 */
const getPaginationGap = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const gapMap = {
    small: theme.spacing.xs,
    medium: theme.spacing.sm,
    large: theme.spacing.md
  };
  return gapMap[size] || gapMap.medium;
};

/**
 * Get pagination padding based on size
 */
const getPaginationPadding = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const paddingMap = {
    small: `${theme.spacing.xs} ${theme.spacing.sm}`,
    medium: `${theme.spacing.sm} ${theme.spacing.md}`,
    large: `${theme.spacing.md} ${theme.spacing.lg}`
  };
  return paddingMap[size] || paddingMap.medium;
};

/**
 * Creates pagination button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Button size variant
 * @param {boolean} isDisabled - Whether button is disabled
 * @param {boolean} isActive - Whether button is active/selected
 * @returns {string} CSS string for pagination button styling
 */
export const createPaginationButtonStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isDisabled: boolean = false,
  isActive: boolean = false
): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: ${getPaginationButtonSize(theme, size)};
  height: ${getPaginationButtonSize(theme, size)};
  padding: 0 ${theme.spacing.sm};
  background-color: ${getPaginationButtonBackground(theme, isActive, isDisabled)};
  color: ${getPaginationButtonColor(theme, isActive, isDisabled)};
  border: ${theme.border.sm} solid ${getPaginationButtonBorder(theme, isActive, isDisabled)};
  border-radius: ${theme.radius.sm};
  cursor: ${isDisabled ? 'not-allowed' : 'pointer'};
  font-size: ${getPaginationButtonFontSize(theme, size)};
  font-weight: ${theme.typography.fontWeight.medium};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  opacity: ${isDisabled ? '0.6' : '1'};

  &:hover:not(:disabled) {
    background-color: ${getPaginationButtonHoverBackground(theme, isActive)};
    border-color: ${getPaginationButtonHoverBorder(theme, isActive)};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Get pagination button size based on size
 */
const getPaginationButtonSize = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const sizeMap = {
    small: '24px',
    medium: '32px',
    large: '40px'
  };
  return sizeMap[size] || sizeMap.medium;
};

/**
 * Get pagination button background based on state
 */
const getPaginationButtonBackground = (
  theme: ThemeTokens,
  isActive: boolean,
  isDisabled: boolean
) => {
  if (isDisabled) {
    return theme.colors.background.tertiary;
  }
  if (isActive) {
    return theme.colors.brand[500];
  }
  return theme.colors.background.primary;
};

/**
 * Get pagination button color based on state
 */
const getPaginationButtonColor = (
  theme: ThemeTokens,
  isActive: boolean,
  isDisabled: boolean
) => {
  if (isDisabled) {
    return theme.colors.text.tertiary;
  }
  if (isActive) {
    return theme.colors.text.inverse;
  }
  return theme.colors.text.primary;
};

/**
 * Get pagination button border based on state
 */
const getPaginationButtonBorder = (
  theme: ThemeTokens,
  isActive: boolean,
  isDisabled: boolean
) => {
  if (isDisabled) {
    return theme.colors.border.light;
  }
  if (isActive) {
    return theme.colors.brand[500];
  }
  return theme.colors.border.light;
};

/**
 * Get pagination button hover background
 */
const getPaginationButtonHoverBackground = (theme: ThemeTokens, isActive: boolean) => {
  if (isActive) {
    return theme.colors.brand[600];
  }
  return theme.colors.background.secondary;
};

/**
 * Get pagination button hover border
 */
const getPaginationButtonHoverBorder = (theme: ThemeTokens, isActive: boolean) => {
  if (isActive) {
    return theme.colors.brand[600];
  }
  return theme.colors.border.medium;
};

/**
 * Get pagination button font size based on size
 */
const getPaginationButtonFontSize = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const fontSizes = {
    small: theme.typography.fontSize.sm,
    medium: theme.typography.fontSize.base,
    large: theme.typography.fontSize.lg
  };
  return fontSizes[size] || fontSizes.medium;
};

/**
 * Creates pagination number styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Number size variant
 * @param {boolean} isActive - Whether number is active/selected
 * @returns {string} CSS string for pagination number styling
 */
export const createPaginationNumberStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isActive: boolean = false
): string => css`
  ${createPaginationButtonStyles(theme, size, false, isActive)}
  min-width: ${getPaginationNumberSize(theme, size)};
  font-weight: ${isActive ?
    theme.typography.fontWeight.semibold :
    theme.typography.fontWeight.medium};
`;

/**
 * Get pagination number size based on size
 */
const getPaginationNumberSize = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const sizeMap = {
    small: '28px',
    medium: '36px',
    large: '44px'
  };
  return sizeMap[size] || sizeMap.medium;
};

/**
 * Creates pagination icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Icon size variant
 * @returns {string} CSS string for pagination icon styling
 */
export const createPaginationIconStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  font-size: ${getPaginationIconSize(theme, size)};
  line-height: 1;
`;

/**
 * Get pagination icon size based on size
 */
const getPaginationIconSize = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const iconSizes = {
    small: theme.typography.fontSize.sm,
    medium: theme.typography.fontSize.base,
    large: theme.typography.fontSize.lg
  };
  return iconSizes[size] || iconSizes.medium;
};

/**
 * Creates pagination total text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Text size variant
 * @returns {string} CSS string for pagination total text styling
 */
export const createPaginationTotalStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  font-size: ${getPaginationTotalFontSize(theme, size)};
  color: ${theme.colors.text.secondary};
  font-weight: ${theme.typography.fontWeight.normal};
  white-space: nowrap;
`;

/**
 * Get pagination total font size based on size
 */
const getPaginationTotalFontSize = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const fontSizes = {
    small: theme.typography.fontSize.sm,
    medium: theme.typography.fontSize.base,
    large: theme.typography.fontSize.lg
  };
  return fontSizes[size] || fontSizes.medium;
};

/**
 * Creates pagination quick jumper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Jumper size variant
 * @returns {string} CSS string for pagination jumper styling
 */
export const createPaginationJumperStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  font-size: ${getPaginationTotalFontSize(theme, size)};
`;

/**
 * Creates pagination jumper input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Input size variant
 * @returns {string} CSS string for pagination jumper input styling
 */
export const createPaginationJumperInputStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  width: ${getPaginationInputWidth(theme, size)};
  height: ${getPaginationInputHeight(theme, size)};
  padding: 0 ${theme.spacing.xs};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${getPaginationTotalFontSize(theme, size)};
  text-align: center;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Get pagination input width based on size
 */
const getPaginationInputWidth = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const widthMap = {
    small: '48px',
    medium: '60px',
    large: '72px'
  };
  return widthMap[size] || widthMap.medium;
};

/**
 * Get pagination input height based on size
 */
const getPaginationInputHeight = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const heightMap = {
    small: '24px',
    medium: '32px',
    large: '40px'
  };
  return heightMap[size] || heightMap.medium;
};

/**
 * Creates pagination size changer styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Size changer variant
 * @returns {string} CSS string for pagination size changer styling
 */
export const createPaginationSizerStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  height: ${getPaginationInputHeight(theme, size)};
  padding: 0 ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${getPaginationTotalFontSize(theme, size)};
  background-color: ${theme.colors.background.primary};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates pagination size changer select styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Select size variant
 * @returns {string} CSS string for pagination size changer select styling
 */
export const createPaginationSizerSelectStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  height: ${getPaginationInputHeight(theme, size)};
  padding: 0 ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-size: ${getPaginationTotalFontSize(theme, size)};
  background-color: ${theme.colors.background.primary};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates responsive styles for mobile devices using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive pagination styling
 */
export const createPaginationResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .pagination-container {
      flex-wrap: wrap;
      gap: ${theme.spacing.xs};
    }
    
    .pagination-button {
      min-width: ${getPaginationButtonSize(theme, 'small')};
      height: ${getPaginationButtonSize(theme, 'small')};
      font-size: ${getPaginationButtonFontSize(theme, 'small')};
    }
    
    .pagination-number {
      min-width: ${getPaginationNumberSize(theme, 'small')};
      font-size: ${getPaginationButtonFontSize(theme, 'small')};
    }
  }
`;

// ============================================================================
// LEGACY EXPORTS (Deprecated - Use create* functions instead)
// ============================================================================

/**
 * @deprecated Use createPaginationContainerStyles instead
 */
export const paginationContainerStyles = createPaginationContainerStyles;

/**
 * @deprecated Use createPaginationButtonStyles instead
 */
export const paginationButtonStyles = createPaginationButtonStyles;

/**
 * @deprecated Use createPaginationNumberStyles instead
 */
export const paginationNumberStyles = createPaginationNumberStyles;

/**
 * @deprecated Use createPaginationIconStyles instead
 */
export const paginationIconStyles = createPaginationIconStyles;

/**
 * @deprecated Use createPaginationTotalStyles instead
 */
export const paginationTotalStyles = createPaginationTotalStyles;

/**
 * @deprecated Use createPaginationJumperStyles instead
 */
export const paginationJumperStyles = createPaginationJumperStyles;

/**
 * @deprecated Use createPaginationJumperInputStyles instead
 */
export const paginationJumperInputStyles = createPaginationJumperInputStyles;

/**
 * @deprecated Use createPaginationSizerStyles instead
 */
export const paginationSizerStyles = createPaginationSizerStyles;

/**
 * @deprecated Use createPaginationSizerSelectStyles instead
 */
export const paginationSizerSelectStyles = createPaginationSizerSelectStyles;

/**
 * @deprecated Use createPaginationResponsiveStyles instead
 */
export const paginationResponsiveStyles = createPaginationResponsiveStyles;
