/** @jsxImportSource @emotion/css */

/**
 * TabNavigation Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for TabNavigation component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for tab navigation
 */
export const tabNavigationContainerStyles = (theme: ThemeTokens) => css`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
`;

/**
 * Styles for tab list container
 */
export const tabListStyles = (
  theme: ThemeTokens,
  variant: 'default' | 'pills' | 'cards' = 'default',
  orientation: 'horizontal' | 'vertical' = 'horizontal'
) => css`
  display: flex;
  flex-direction: ${orientation === 'vertical' ? 'column' : 'row'};
  gap: ${getTabListGap(theme, variant, orientation)};
  border-bottom: ${variant === 'default' && orientation === 'horizontal' ?
    `${theme.border.sm} solid ${theme.colors.border.light}` :
    'none'};
  border-right: ${variant === 'default' && orientation === 'vertical' ?
    `${theme.border.sm} solid ${theme.colors.border.light}` :
    'none'};
  margin-bottom: ${orientation === 'horizontal' ? theme.spacing.md : '0'};
  margin-right: ${orientation === 'vertical' ? theme.spacing.md : '0'};
`;

/**
 * Get gap styles based on variant and orientation
 */
const getTabListGap = (
  theme: ThemeTokens,
  variant: 'default' | 'pills' | 'cards' = 'default',
  orientation: 'horizontal' | 'vertical' = 'horizontal'
) => {
  const gaps = {
    default: orientation === 'vertical' ? theme.spacing.sm : theme.spacing.sm,
    pills: orientation === 'vertical' ? theme.spacing.md : theme.spacing.md,
    cards: orientation === 'vertical' ? theme.spacing.lg : theme.spacing.lg
  };
  return gaps[variant];
};

/**
 * Styles for individual tab buttons
 */
export const tabButtonStyles = (
  theme: ThemeTokens,
  isActive: boolean = false,
  variant: 'default' | 'pills' | 'cards' = 'default',
  size: 'sm' | 'md' | 'lg' = 'md',
  orientation: 'horizontal' | 'vertical' = 'horizontal',
  disabled: boolean = false
) => css`
  background: ${getTabBackground(theme, isActive, variant)};
  color: ${getTabColor(theme, isActive, variant)};
  border: ${getTabBorder(theme, isActive, variant, orientation)};
  padding: ${getTabPadding(theme, size, orientation)};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  font-size: ${getTabFontSize(theme, size)};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${getTabBorderRadius(theme, variant, orientation)};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  position: relative;
  white-space: nowrap;
  user-select: none;
  opacity: ${disabled ? '0.6' : '1'};

  &:hover:not(:disabled) {
    background: ${getTabHoverBackground(theme, isActive, variant)};
    border-color: ${getTabHoverBorder(theme, isActive, variant)};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Get tab background based on state and variant
 */
const getTabBackground = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'cards'
) => {
  if (variant === 'default') {
    return isActive ? theme.colors.brand[500] : theme.colors.background.secondary;
  } else if (variant === 'pills') {
    return isActive ? theme.colors.brand[500] : 'transparent';
  } else if (variant === 'cards') {
    return isActive ? theme.colors.background.primary : theme.colors.background.tertiary;
  }
  return theme.colors.background.secondary;
};

/**
 * Get tab color based on state and variant
 */
const getTabColor = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'cards'
) => {
  if (variant === 'default' || variant === 'pills') {
    return isActive ? theme.colors.text.inverse : theme.colors.text.primary;
  } else if (variant === 'cards') {
    return isActive ? theme.colors.brand[500] : theme.colors.text.primary;
  }
  return theme.colors.text.primary;
};

/**
 * Get tab border based on state and variant
 */
const getTabBorder = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'cards',
  orientation: 'horizontal' | 'vertical'
) => {
  if (variant === 'default') {
    return `${theme.border.md} solid ${isActive ?
      theme.colors.brand[500] : 'transparent'}`;
  } else if (variant === 'pills') {
    return 'none';
  } else if (variant === 'cards') {
    return `${theme.border.sm} solid ${isActive ?
      theme.colors.brand[500] : theme.colors.border.light}`;
  }
  return 'none';
};

/**
 * Get tab hover background
 */
const getTabHoverBackground = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'cards'
) => {
  if (variant === 'default') {
    return isActive ? theme.colors.brand[500] : theme.colors.background.tertiary;
  } else if (variant === 'pills') {
    return isActive ? theme.colors.brand[500] : theme.colors.background.tertiary;
  } else if (variant === 'cards') {
    return isActive ? theme.colors.background.primary : theme.colors.background.secondary;
  }
  return theme.colors.background.tertiary;
};

/**
 * Get tab hover border
 */
const getTabHoverBorder = (
  theme: ThemeTokens,
  isActive: boolean,
  variant: 'default' | 'pills' | 'cards'
) => {
  if (variant === 'default') {
    return isActive ? theme.colors.brand[500] : theme.colors.border.light;
  } else if (variant === 'pills') {
    return 'none';
  } else if (variant === 'cards') {
    return isActive ? theme.colors.brand[500] : theme.colors.border.medium;
  }
  return theme.colors.border.light;
};

/**
 * Get tab padding based on size and orientation
 */
const getTabPadding = (
  theme: ThemeTokens,
  size: 'sm' | 'md' | 'lg',
  orientation: 'horizontal' | 'vertical'
) => {
  const paddingMap = {
    horizontal: {
      sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
      md: `${theme.spacing.sm} ${theme.spacing.md}`,
      lg: `${theme.spacing.md} ${theme.spacing.lg}`
    },
    vertical: {
      sm: `${theme.spacing.sm} ${theme.spacing.xs}`,
      md: `${theme.spacing.md} ${theme.spacing.sm}`,
      lg: `${theme.spacing.lg} ${theme.spacing.md}`
    }
  };
  return paddingMap[orientation]?.[size] || paddingMap.horizontal.md;
};

/**
 * Get tab font size based on size
 */
const getTabFontSize = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg') => {
  const fontSizes = {
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg
  };
  return fontSizes[size] || fontSizes.md;
};

/**
 * Get tab border radius based on variant and orientation
 */
const getTabBorderRadius = (
  theme: ThemeTokens,
  variant: 'default' | 'pills' | 'cards',
  orientation: 'horizontal' | 'vertical'
) => {
  if (variant === 'pills') {
    return theme.radius.lg;
  } else if (variant === 'cards') {
    return theme.radius.md;
  }
  return orientation === 'horizontal' ?
    `${theme.radius.md} ${theme.radius.md} 0 0` :
    `0 0 ${theme.radius.md} ${theme.radius.md}`;
};

/**
 * Styles for tab content container
 */
export const tabContentContainerStyles = (
  theme: ThemeTokens,
  orientation: 'horizontal' | 'vertical' = 'horizontal'
) => css`
  margin-top: ${orientation === 'horizontal' ? theme.spacing.lg : '0'};
  margin-left: ${orientation === 'vertical' ? theme.spacing.lg : '0'};
  position: relative;
  min-height: 200px;
`;

/**
 * Styles for tab panel content
 */
export const tabPanelStyles = (
  theme: ThemeTokens,
  isTransitioning: boolean = false
) => css`
  opacity: ${isTransitioning ? '0' : '1'};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  animation: ${isTransitioning ? 'none' : `${tabPanelFadeIn} ${theme.animation.duration.fast}ms ${theme.animation.easing.ease}`};
`;

/**
 * Keyframe animation for tab panel fade-in
 */
const tabPanelFadeIn = css`
  @keyframes tabPanelFadeIn {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

/**
 * Badge styles for tab notifications
 */
export const tabBadgeStyles = (theme: ThemeTokens) => css`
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
export const tabNavigationResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${tabListStyles(theme, 'default', 'horizontal')} {
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }
    
    ${tabButtonStyles(theme, false, 'default', 'md', 'horizontal', false)} {
      padding: ${theme.spacing.xs} ${theme.spacing.md};
      font-size: ${getTabFontSize(theme, 'sm')};
      min-width: fit-content;
    }
  }
`;
