/**
 * Menu Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Menu component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Menu component variants
 */
type MenuMode = 'vertical' | 'horizontal' | 'inline';
type MenuSize = 'small' | 'medium' | 'large';
type MenuTheme = 'light' | 'dark';

/**
 * Creates base container styles for menu using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuMode} mode - Menu display mode
 * @param {MenuSize} size - Menu size variant
 * @param {MenuTheme} menuTheme - Menu theme variant
 * @returns {string} CSS string for styling
 */
export const createMenuContainerStyles = (
  theme: ThemeTokens,
  mode: MenuMode = 'vertical',
  size: MenuSize = 'medium',
  menuTheme: MenuTheme = 'light'
): string => css`
  display: flex;
  flex-direction: ${mode === 'horizontal' ? 'row' : 'column'};
  background-color: ${menuTheme === 'dark' ? theme.colors.text.primary : theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${(() => {
    switch (size) {
      case 'small':
        return theme.spacing.sm;
      case 'medium':
        return theme.spacing.md;
      case 'large':
        return theme.spacing.lg;
      default:
        return theme.spacing.md;
    }
  })()};
  min-width: ${mode === 'horizontal' ? 'auto' : '200px'};
  box-shadow: ${mode === 'horizontal' ? 'none' : theme.shadows.sm};
`;

/**
 * @deprecated Use createMenuContainerStyles instead
 */
export const menuContainerStyles = createMenuContainerStyles;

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
 * Creates individual menu item styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuMode} mode - Menu display mode
 * @param {MenuSize} size - Menu size variant
 * @param {boolean} isSelected - Whether the menu item is currently selected
 * @param {boolean} isDisabled - Whether the menu item is disabled
 * @param {number} level - Nesting level for indentation
 * @returns {string} CSS string for styling
 */
export const createMenuItemStyles = (
  theme: ThemeTokens,
  mode: MenuMode = 'vertical',
  size: MenuSize = 'medium',
  isSelected: boolean = false,
  isDisabled: boolean = false,
  level: number = 0
): string => css`
  display: flex;
  align-items: center;
  padding: ${(() => {
    const basePadding = (() => {
      switch (size) {
        case 'small':
          return `${theme.spacing.xs} ${theme.spacing.sm}`;
        case 'medium':
          return `${theme.spacing.sm} ${theme.spacing.md}`;
        case 'large':
          return `${theme.spacing.md} ${theme.spacing.lg}`;
        default:
          return `${theme.spacing.sm} ${theme.spacing.md}`;
      }
    })();

    if (mode === 'horizontal') {
      return basePadding;
    }

    const leftPadding = level > 0 ? `${level * 20}px` : basePadding.split(' ')[0];
    return `${leftPadding} ${basePadding.split(' ')[1]}`;
  })()};
  margin: ${(() => {
    if (mode === 'horizontal') {
      return `0 ${theme.spacing.xs} 0`;
    }
    return `0 0 ${theme.spacing.xs}`;
  })()};
  color: ${(() => {
    if (isDisabled) return theme.colors.text.tertiary;
    if (isSelected) return theme.colors.brand[500];
    return theme.colors.text.primary;
  })()};
  background-color: ${(() => {
    if (isDisabled) return 'transparent';
    if (isSelected) return theme.colors.brand[100];
    return 'transparent';
  })()};
  border: none;
  border-radius: ${theme.radius.sm};
  cursor: ${isDisabled ? 'not-allowed' : 'pointer'};
  font-size: ${(() => {
    switch (size) {
      case 'small':
        return theme.typography.fontSize.sm;
      case 'medium':
        return theme.typography.fontSize.base;
      case 'large':
        return theme.typography.fontSize.lg;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
  font-weight: ${isSelected ? theme.typography.fontWeight.medium : theme.typography.fontWeight.normal};
  text-decoration: none;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  position: relative;
  white-space: nowrap;
  user-select: none;
  opacity: ${isDisabled ? '0.6' : '1'};

  &:hover:not(:disabled):not(.selected) {
    background-color: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * @deprecated Use createMenuItemStyles instead
 */
export const menuItemStyles = createMenuItemStyles;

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
 * Creates menu icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuSize} size - Menu size variant
 * @returns {string} CSS string for styling
 */
export const createMenuIconStyles = (
  theme: ThemeTokens,
  size: MenuSize = 'medium'
): string => css`
  display: flex;
  align-items: center;
  margin-right: ${theme.spacing.sm};
  font-size: ${(() => {
    switch (size) {
      case 'small':
        return theme.typography.fontSize.sm;
      case 'medium':
        return theme.typography.fontSize.base;
      case 'large':
        return theme.typography.fontSize.lg;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
  color: inherit;
`;

/**
 * @deprecated Use createMenuIconStyles instead
 */
export const menuIconStyles = createMenuIconStyles;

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
 * Creates menu label styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuSize} size - Menu size variant
 * @returns {string} CSS string for styling
 */
export const createMenuLabelStyles = (
  theme: ThemeTokens,
  size: MenuSize = 'medium'
): string => css`
  flex: 1;
  font-size: ${(() => {
    switch (size) {
      case 'small':
        return theme.typography.fontSize.sm;
      case 'medium':
        return theme.typography.fontSize.base;
      case 'large':
        return theme.typography.fontSize.lg;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
  color: inherit;
`;

/**
 * @deprecated Use createMenuLabelStyles instead
 */
export const menuLabelStyles = createMenuLabelStyles;

/**
 * Creates menu arrow/submenu indicator styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuSize} size - Menu size variant
 * @param {boolean} isOpen - Whether the submenu is currently open
 * @returns {string} CSS string for styling
 */
export const createMenuArrowStyles = (
  theme: ThemeTokens,
  size: MenuSize = 'medium',
  isOpen: boolean = false
): string => css`
  margin-left: auto;
  font-size: ${(() => {
    switch (size) {
      case 'small':
        return theme.typography.fontSize.sm;
      case 'medium':
        return theme.typography.fontSize.base;
      case 'large':
        return theme.typography.fontSize.lg;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
  color: ${theme.colors.text.tertiary};
  transition: transform ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  transform: ${isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

/**
 * @deprecated Use createMenuArrowStyles instead
 */
export const menuArrowStyles = createMenuArrowStyles;

/**
 * Creates menu divider styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuMode} mode - Menu display mode
 * @returns {string} CSS string for styling
 */
export const createMenuDividerStyles = (
  theme: ThemeTokens,
  mode: MenuMode = 'vertical'
): string => css`
  height: ${mode === 'horizontal' ? 'auto' : theme.border.sm};
  width: ${mode === 'horizontal' ? theme.border.sm : 'auto'};
  background-color: ${theme.colors.border.light};
  margin: ${theme.spacing.xs} 0;
`;

/**
 * @deprecated Use createMenuDividerStyles instead
 */
export const menuDividerStyles = createMenuDividerStyles;

/**
 * Creates menu group styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuMode} mode - Menu display mode
 * @returns {string} CSS string for styling
 */
export const createMenuGroupStyles = (
  theme: ThemeTokens,
  mode: MenuMode = 'vertical'
): string => css`
  display: flex;
  flex-direction: ${mode === 'horizontal' ? 'row' : 'column'};
  margin: ${theme.spacing.sm} 0;
`;

/**
 * @deprecated Use createMenuGroupStyles instead
 */
export const menuGroupStyles = createMenuGroupStyles;

/**
 * Creates menu group title styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuSize} size - Menu size variant
 * @returns {string} CSS string for styling
 */
export const createMenuGroupTitleStyles = (
  theme: ThemeTokens,
  size: MenuSize = 'medium'
): string => css`
  padding: ${(() => {
    switch (size) {
      case 'small':
        return `${theme.spacing.xs} ${theme.spacing.sm}`;
      case 'medium':
        return `${theme.spacing.sm} ${theme.spacing.md}`;
      case 'large':
        return `${theme.spacing.md} ${theme.spacing.lg}`;
      default:
        return `${theme.spacing.sm} ${theme.spacing.md}`;
    }
  })()};
  font-size: ${(() => {
    switch (size) {
      case 'small':
        return theme.typography.fontSize.sm;
      case 'medium':
        return theme.typography.fontSize.base;
      case 'large':
        return theme.typography.fontSize.lg;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

/**
 * @deprecated Use createMenuGroupTitleStyles instead
 */
export const menuGroupTitleStyles = createMenuGroupTitleStyles;

/**
 * Creates submenu styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuMode} mode - Menu display mode
 * @returns {string} CSS string for styling
 */
export const createSubmenuStyles = (
  theme: ThemeTokens,
  mode: MenuMode = 'vertical'
): string => css`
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
 * @deprecated Use createSubmenuStyles instead
 */
export const submenuStyles = createSubmenuStyles;

/**
 * Creates responsive styles for mobile devices using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMenuResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${createMenuContainerStyles(theme, 'vertical', 'medium', 'light')} {
      width: 100%;
      min-width: auto;
    }
    
    ${createMenuItemStyles(theme, 'vertical', 'medium', false, false, 0)} {
      padding: ${(() => {
    switch ('small') {
      case 'small':
        return `${theme.spacing.xs} ${theme.spacing.sm}`;
      default:
        return `${theme.spacing.sm} ${theme.spacing.md}`;
    }
  })()};
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

/**
 * @deprecated Use createMenuResponsiveStyles instead
 */
export const menuResponsiveStyles = createMenuResponsiveStyles;
