/**
 * Menu Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Menu component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for menu
 */
export const menuContainerStyles = (
  theme: ThemeTokens,
  mode: 'vertical' | 'horizontal' | 'inline' = 'vertical',
  size: 'small' | 'medium' | 'large' = 'medium',
  menuTheme: 'light' | 'dark' = 'light'
) => css`
  display: flex;
  flex-direction: ${mode === 'horizontal' ? 'row' : 'column'};
  background-color: ${menuTheme === 'dark' ?
    theme.colors.text.primary :
    theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${getMenuPadding(theme, size)};
  min-width: ${mode === 'horizontal' ? 'auto' : '200px'};
  box-shadow: ${mode === 'horizontal' ? 'none' :
    theme.shadows.sm};
`;

/**
 * Get menu padding based on size
 */
const getMenuPadding = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large'
) => {
  const paddingMap = {
    small: theme.spacing.sm,
    medium: theme.spacing.md,
    large: theme.spacing.lg
  };
  return paddingMap[size] || paddingMap.medium;
};

/**
 * Individual menu item styles
 */
export const menuItemStyles = (
  theme: ThemeTokens,
  mode: 'vertical' | 'horizontal' | 'inline' = 'vertical',
  size: 'small' | 'medium' | 'large' = 'medium',
  isSelected: boolean = false,
  isDisabled: boolean = false,
  level: number = 0
) => css`
  display: flex;
  align-items: center;
  padding: ${getMenuItemPadding(theme, size)};
  margin: ${getMenuItemMargin(theme, mode, size)};
  color: ${getMenuItemColor(theme, isSelected, isDisabled)};
  background-color: ${getMenuItemBackground(theme, isSelected, isDisabled)};
  border: none;
  border-radius: ${theme.radius.sm};
  cursor: ${isDisabled ? 'not-allowed' : 'pointer'};
  font-size: ${getMenuItemFontSize(theme, size)};
  font-weight: ${isSelected ?
    theme.typography.fontWeight.medium :
    theme.typography.fontWeight.normal};
  text-decoration: none;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  position: relative;
  white-space: nowrap;
  user-select: none;
  opacity: ${isDisabled ? '0.6' : '1'};
  padding-left: ${level > 0 ? `${level * 20}px` : getMenuItemPadding(theme, size).split(' ')[0]};

  &:hover:not(:disabled) {
    background-color: ${getMenuItemHoverBackground(theme, isSelected)};
    color: ${getMenuItemHoverColor(theme, isSelected)};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Get menu item padding based on size
 */
const getMenuItemPadding = (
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
 * Get menu item margin based on mode and size
 */
const getMenuItemMargin = (
  theme: ThemeTokens,
  mode: 'vertical' | 'horizontal' | 'inline',
  size: 'small' | 'medium' | 'large'
) => {
  if (mode === 'horizontal') {
    return `0 ${theme.spacing.xs} 0 0`;
  }
  return `0 0 ${theme.spacing.xs} 0`;
};

/**
 * Get menu item color based on state
 */
const getMenuItemColor = (
  theme: ThemeTokens,
  isSelected: boolean,
  isDisabled: boolean
) => {
  if (isDisabled) {
    return theme.colors.text.tertiary;
  }
  if (isSelected) {
    return theme.colors.brand[500];
  }
  return theme.colors.text.primary;
};

/**
 * Get menu item background based on state
 */
const getMenuItemBackground = (
  theme: ThemeTokens,
  isSelected: boolean,
  isDisabled: boolean
) => {
  if (isDisabled) {
    return 'transparent';
  }
  if (isSelected) {
    return theme.colors.brand[100];
  }
  return 'transparent';
};

/**
 * Get menu item hover background
 */
const getMenuItemHoverBackground = (theme: ThemeTokens, isSelected: boolean) => {
  if (isSelected) {
    return theme.colors.brand[200];
  }
  return theme.colors.background.secondary;
};

/**
 * Get menu item hover color
 */
const getMenuItemHoverColor = (theme: ThemeTokens, isSelected: boolean) => {
  if (isSelected) {
    return theme.colors.brand[600];
  }
  return theme.colors.text.primary;
};

/**
 * Get menu item font size based on size
 */
const getMenuItemFontSize = (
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
 * Menu icon styles
 */
export const menuIconStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
) => css`
  display: flex;
  align-items: center;
  margin-right: ${theme.spacing.sm};
  font-size: ${getMenuIconFontSize(theme, size)};
  color: inherit;
`;

/**
 * Get menu icon font size based on size
 */
const getMenuIconFontSize = (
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
 * Menu label styles
 */
export const menuLabelStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
) => css`
  flex: 1;
  font-size: ${getMenuItemFontSize(theme, size)};
  color: inherit;
`;

/**
 * Menu arrow/submenu indicator styles
 */
export const menuArrowStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isOpen: boolean = false
) => css`
  margin-left: auto;
  font-size: ${getMenuIconFontSize(theme, size)};
  color: ${theme.colors.text.tertiary};
  transition: transform ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  transform: ${isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

/**
 * Menu divider styles
 */
export const menuDividerStyles = (
  theme: ThemeTokens,
  mode: 'vertical' | 'horizontal' | 'inline' = 'vertical'
) => css`
  height: ${mode === 'horizontal' ? 'auto' : theme.border.sm};
  width: ${mode === 'horizontal' ? theme.border.sm : 'auto'};
  background-color: ${theme.colors.border.light};
  margin: ${theme.spacing.xs} 0;
`;

/**
 * Menu group styles
 */
export const menuGroupStyles = (
  theme: ThemeTokens,
  mode: 'vertical' | 'horizontal' | 'inline' = 'vertical'
) => css`
  display: flex;
  flex-direction: ${mode === 'horizontal' ? 'row' : 'column'};
  margin: ${theme.spacing.sm} 0;
`;

/**
 * Menu group title styles
 */
export const menuGroupTitleStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
) => css`
  padding: ${getMenuItemPadding(theme, size)};
  font-size: ${getMenuItemFontSize(theme, size)};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

/**
 * Submenu styles
 */
export const submenuStyles = (
  theme: ThemeTokens,
  mode: 'vertical' | 'horizontal' | 'inline' = 'vertical'
) => css`
  position: absolute;
  top: 0;
  left: 100%;
  background-color: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  box-shadow: ${theme.shadows.sm};
  z-index: 1000;
  min-width: 200px;
  ${mode === 'horizontal' ? css`
    top: 100%;
    left: 0;
  ` : ''}
`;

/**
 * Responsive styles for mobile devices
 */
export const menuResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${menuContainerStyles(theme, 'vertical', 'medium', 'light')} {
      width: 100%;
      min-width: auto;
    }
    
    ${menuItemStyles(theme, 'vertical', 'medium', false, false, 0)} {
      padding: ${getMenuItemPadding(theme, 'small')};
      font-size: ${getMenuItemFontSize(theme, 'small')};
    }
  }
`;
