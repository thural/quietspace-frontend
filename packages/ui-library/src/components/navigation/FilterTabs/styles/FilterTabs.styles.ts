/** @jsxImportSource @emotion/css */

/**
 * FilterTabs Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for FilterTabs component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for filter tabs
 */
export const filterTabsContainerStyles = (
  theme: ThemeTokens,
  variant: 'default' | 'pills' | 'underline' = 'default',
  fullWidth: boolean = false
) => css`
  display: flex;
  align-items: center;
  gap: ${getFilterTabsGap(theme, variant)};
  border-bottom: ${variant === 'underline' ?
    `${theme.border.sm} solid ${theme.colors.border.light}` :
    'none'};
  width: ${fullWidth ? '100%' : 'fit-content'};
`;

/**
 * Get gap styles based on variant
 */
const getFilterTabsGap = (
  theme: ThemeTokens,
  variant: 'default' | 'pills' | 'underline' = 'default'
) => {
  const gaps = {
    default: theme.spacing.sm,
    pills: theme.spacing.md,
    underline: theme.spacing.lg
  };
  return gaps[variant];
};

/**
 * Individual filter tab button styles
 */
export const filterTabButtonStyles = (
  theme: ThemeTokens,
  isActive: boolean = false,
  variant: 'default' | 'pills' | 'underline' = 'default',
  size: 'sm' | 'md' | 'lg' = 'md',
  disabled: boolean = false,
  fullWidth: boolean = false
) => css`
  background: ${getFilterTabBackground(theme, isActive, variant)};
  color: ${getFilterTabColor(theme, isActive, variant)};
  border: ${getFilterTabBorder(theme, isActive, variant)};
  padding: ${getFilterTabPadding(theme, size)};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  font-size: ${getFilterTabFontSize(theme, size)};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${getFilterTabBorderRadius(theme, variant)};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  position: relative;
  white-space: nowrap;
  user-select: none;
  opacity: ${disabled ? '0.6' : '1'};
  flex: ${fullWidth ? '1' : '0'};

  &:hover:not(:disabled) {
    background: ${getFilterTabHoverBackground(theme, isActive, variant)};
    border-color: ${getFilterTabHoverBorder(theme, isActive, variant)};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Get tab background based on state and variant
 */
const getFilterTabBackground = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'underline'
) => {
  if (variant === 'default') {
    return isActive ? theme.colors.brand[500] : theme.colors.background.secondary;
  } else if (variant === 'pills') {
    return isActive ? theme.colors.brand[500] : theme.colors.background.secondary;
  } else if (variant === 'underline') {
    return 'transparent';
  }
  return theme.colors.background.secondary;
};

/**
 * Get tab color based on state and variant
 */
const getFilterTabColor = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'underline'
) => {
  if (variant === 'default' || variant === 'pills') {
    return isActive ? theme.colors.text.inverse : theme.colors.text.primary;
  } else if (variant === 'underline') {
    return isActive ? theme.colors.brand[500] : theme.colors.text.secondary;
  }
  return theme.colors.text.primary;
};

/**
 * Get tab border based on state and variant
 */
const getFilterTabBorder = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'underline'
) => {
  if (variant === 'default') {
    return 'none';
  } else if (variant === 'pills') {
    return 'none';
  } else if (variant === 'underline') {
    return `${theme.border.sm} solid ${isActive ?
      theme.colors.brand[500] : 'transparent'}`;
  }
  return 'none';
};

/**
 * Get tab hover background
 */
const getFilterTabHoverBackground = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'underline'
) => {
  if (variant === 'default') {
    return isActive ? theme.colors.brand[500] : theme.colors.background.tertiary;
  } else if (variant === 'pills') {
    return isActive ? theme.colors.brand[500] : theme.colors.background.tertiary;
  } else if (variant === 'underline') {
    return 'transparent';
  }
  return theme.colors.background.tertiary;
};

/**
 * Get tab hover border
 */
const getFilterTabHoverBorder = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'underline'
) => {
  if (variant === 'default') {
    return 'none';
  } else if (variant === 'pills') {
    return 'none';
  } else if (variant === 'underline') {
    return `${theme.border.sm} solid ${isActive ?
      theme.colors.brand[500] : theme.colors.border.light}`;
  }
  return 'none';
};

/**
 * Get tab padding based on size
 */
const getFilterTabPadding = (
  theme: ThemeTokens,
  size: 'sm' | 'md' | 'lg'
) => {
  const paddingMap = {
    sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
    md: `${theme.spacing.sm} ${theme.spacing.md}`,
    lg: `${theme.spacing.md} ${theme.spacing.lg}`
  };
  return paddingMap[size] || paddingMap.md;
};

/**
 * Get tab font size based on size
 */
const getFilterTabFontSize = (
  theme: ThemeTokens,
  size: 'sm' | 'md' | 'lg'
) => {
  const fontSizes = {
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg
  };
  return fontSizes[size] || fontSizes.md;
};

/**
 * Get tab border radius based on variant
 */
const getFilterTabBorderRadius = (
  theme: ThemeTokens,
  variant: 'default' | 'pills' | 'underline'
) => {
  if (variant === 'pills') {
    return theme.radius.lg;
  } else if (variant === 'underline') {
    return '0';
  }
  return theme.radius.sm;
};

/**
 * Badge styles for tab notifications
 */
export const filterTabBadgeStyles = (theme: ThemeTokens) => css`
  margin-left: ${theme.spacing.sm};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 ${theme.spacing.xs};
  border-radius: ${theme.radius.lg};
  background-color: ${theme.colors.semantic.error};
  color: ${theme.colors.text.inverse};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: 1;
`;

/**
 * Responsive styles for mobile devices
 */
export const filterTabsResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${filterTabsContainerStyles(theme, 'default', false)} {
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }
    
    ${filterTabButtonStyles(theme, false, 'default', 'md', false, false)} {
      padding: ${getFilterTabPadding(theme, 'sm')};
      font-size: ${getFilterTabFontSize(theme, 'sm')};
      min-width: fit-content;
    }
  }
`;
