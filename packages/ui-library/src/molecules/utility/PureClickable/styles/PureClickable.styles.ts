/**
 * PureClickable Styles - Enterprise Emotion CSS Implementation
 * 
 * Enterprise-grade styling system with direct theme access patterns.
 * Follows 2025-2026 style standards with composable functions.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ClickableVariant, ClickableSize } from '../interfaces/IPureClickable';

/**
 * Creates clickable styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {ClickableVariant} params.variant - Clickable variant
 * @param {ClickableSize} params.size - Clickable size
 * @param {boolean} params.disabled - Disabled state
 * @param {boolean} params.loading - Loading state
 * @param {boolean} params.isPressed - Pressed state
 * @param {boolean} params.fullWidth - Full width
 * @returns {string} CSS string for styling
 */
export const createClickableStyles = ({ 
  theme, 
  variant = 'default',
  size = 'md',
  disabled = false,
  loading = false,
  isPressed = false,
  fullWidth = false
}: {
  theme: ThemeTokens;
  variant?: ClickableVariant;
  size?: ClickableSize;
  disabled?: boolean;
  loading?: boolean;
  isPressed?: boolean;
  fullWidth?: boolean;
}): string => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${getPadding(size, theme)};
  border: 1px solid ${getBorderColor(variant, theme)};
  border-radius: ${theme.radius.md};
  background: ${getBackgroundColor(variant, theme, disabled, isPressed)};
  color: ${getTextColor(variant, theme, disabled)};
  font-size: ${getFontSize(size, theme)};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: ${disabled || loading ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  text-decoration: none;
  outline: none;
  user-select: none;
  ${fullWidth && css`width: 100%;`}

  &:hover {
    ${!disabled && !loading && css`
      background: ${getHoverBackgroundColor(variant, theme)};
      border-color: ${getHoverBorderColor(variant, theme)};
      color: ${getHoverTextColor(variant, theme)};
    `}
  }

  &:active {
    ${!disabled && !loading && css`
      background: ${getActiveBackgroundColor(variant, theme)};
      border-color: ${getActiveBorderColor(variant, theme)};
      color: ${getActiveTextColor(variant, theme)};
    `}
  }

  &:focus {
    ${!disabled && css`
      outline: 2px solid ${theme.colors.brand['500']};
      outline-offset: 2px;
    `}
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * Base clickable styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const clickable = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Disabled styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const disabled = ({ theme }: { theme: ThemeTokens }): string => css`
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
`;

/**
 * Loading styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const loading = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  opacity: 0.8;
`;

/**
 * Helper function to get padding based on size
 */
function getPadding(size: ClickableSize, theme: ThemeTokens): string {
  const sizeMap = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };
  return sizeMap[size] || sizeMap.md;
}

/**
 * Helper function to get font size based on size
 */
function getFontSize(size: ClickableSize, theme: ThemeTokens): string {
  const sizeMap = {
    xs: theme.typography.fontSize.xs,
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.md,
    lg: theme.typography.fontSize.lg,
    xl: theme.typography.fontSize.xl
  };
  return sizeMap[size] || sizeMap.md;
}

/**
 * Helper function to get border color based on variant
 */
function getBorderColor(variant: ClickableVariant, theme: ThemeTokens): string {
  const variantMap = {
    default: theme.colors.border.medium,
    primary: theme.colors.brand['500'],
    secondary: theme.colors.border.medium,
    success: theme.colors.semantic.success,
    warning: theme.colors.semantic.warning,
    danger: theme.colors.semantic.error,
    ghost: 'transparent',
    link: 'transparent'
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get background color based on variant and state
 */
function getBackgroundColor(variant: ClickableVariant, theme: ThemeTokens, disabled?: boolean, isPressed?: boolean): string {
  if (disabled) {
    return theme.colors.background.disabled;
  }
  
  if (isPressed) {
    const pressedMap = {
      default: theme.colors.background.secondary,
      primary: theme.colors.brand['600'],
      secondary: theme.colors.background.secondary,
      success: theme.colors.semantic.successDark,
      warning: theme.colors.semantic.warningDark,
      danger: theme.colors.semantic.errorDark,
      ghost: theme.colors.background.secondary,
      link: theme.colors.background.secondary
    };
    return pressedMap[variant] || pressedMap.default;
  }

  const variantMap = {
    default: theme.colors.background.primary,
    primary: theme.colors.brand['500'],
    secondary: theme.colors.background.primary,
    success: theme.colors.semantic.success,
    warning: theme.colors.semantic.warning,
    danger: theme.colors.semantic.error,
    ghost: 'transparent',
    link: 'transparent'
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get text color based on variant and state
 */
function getTextColor(variant: ClickableVariant, theme: ThemeTokens, disabled?: boolean): string {
  if (disabled) {
    return theme.colors.text.disabled;
  }

  const variantMap = {
    default: theme.colors.text.primary,
    primary: theme.colors.text.inverse,
    secondary: theme.colors.text.primary,
    success: theme.colors.text.inverse,
    warning: theme.colors.text.inverse,
    danger: theme.colors.text.inverse,
    ghost: theme.colors.text.primary,
    link: theme.colors.brand['500']
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get hover background color
 */
function getHoverBackgroundColor(variant: ClickableVariant, theme: ThemeTokens): string {
  const variantMap = {
    default: theme.colors.background.secondary,
    primary: theme.colors.brand['600'],
    secondary: theme.colors.background.secondary,
    success: theme.colors.semantic.successDark,
    warning: theme.colors.semantic.warningDark,
    danger: theme.colors.semantic.errorDark,
    ghost: theme.colors.background.secondary,
    link: theme.colors.background.secondary
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get hover border color
 */
function getHoverBorderColor(variant: ClickableVariant, theme: ThemeTokens): string {
  const variantMap = {
    default: theme.colors.border.dark,
    primary: theme.colors.brand['600'],
    secondary: theme.colors.border.dark,
    success: theme.colors.semantic.successDark,
    warning: theme.colors.semantic.warningDark,
    danger: theme.colors.semantic.errorDark,
    ghost: theme.colors.border.medium,
    link: theme.colors.border.medium
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get hover text color
 */
function getHoverTextColor(variant: ClickableVariant, theme: ThemeTokens): string {
  const variantMap = {
    default: theme.colors.text.primary,
    primary: theme.colors.text.inverse,
    secondary: theme.colors.text.primary,
    success: theme.colors.text.inverse,
    warning: theme.colors.text.inverse,
    danger: theme.colors.text.inverse,
    ghost: theme.colors.text.primary,
    link: theme.colors.brand['600']
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get active background color
 */
function getActiveBackgroundColor(variant: ClickableVariant, theme: ThemeTokens): string {
  const variantMap = {
    default: theme.colors.background.secondary,
    primary: theme.colors.brand['700'],
    secondary: theme.colors.background.secondary,
    success: theme.colors.semantic.successDark,
    warning: theme.colors.semantic.warningDark,
    danger: theme.colors.semantic.errorDark,
    ghost: theme.colors.background.secondary,
    link: theme.colors.background.secondary
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get active border color
 */
function getActiveBorderColor(variant: ClickableVariant, theme: ThemeTokens): string {
  const variantMap = {
    default: theme.colors.border.dark,
    primary: theme.colors.brand['700'],
    secondary: theme.colors.border.dark,
    success: theme.colors.semantic.successDark,
    warning: theme.colors.semantic.warningDark,
    danger: theme.colors.semantic.errorDark,
    ghost: theme.colors.border.medium,
    link: theme.colors.border.medium
  };
  return variantMap[variant] || variantMap.default;
}

/**
 * Helper function to get active text color
 */
function getActiveTextColor(variant: ClickableVariant, theme: ThemeTokens): string {
  const variantMap = {
    default: theme.colors.text.primary,
    primary: theme.colors.text.inverse,
    secondary: theme.colors.text.primary,
    success: theme.colors.text.inverse,
    warning: theme.colors.text.inverse,
    danger: theme.colors.text.inverse,
    ghost: theme.colors.text.primary,
    link: theme.colors.brand['700']
  };
  return variantMap[variant] || variantMap.default;
}
