/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Creates base sidebar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Sidebar variant
 * @param {ComponentSize} size - Sidebar size
 * @param {string} position - Sidebar position
 * @param {boolean} isCollapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar styling
 */
export const createSidebarStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'default',
  size: ComponentSize = 'md',
  position: 'left' | 'right' = 'left',
  isCollapsed: boolean = false
): string => css`
  position: ${position === 'left' ? 'fixed' : 'fixed'};
  top: 0;
  ${position}: 0;
  bottom: 0;
  width: ${getSidebarWidth(size, isCollapsed)};
  background-color: ${getSidebarBackgroundColor(theme, variant)};
  border-right: ${position === 'left' ? `1px solid ${theme.colors.neutral[200]}` : 'none'};
  border-left: ${position === 'right' ? `1px solid ${theme.colors.neutral[200]}` : 'none'};
  box-shadow: ${theme.shadows.md};
  z-index: 100;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
  overflow: hidden;
  
  /* Size variations */
  ${size === 'xs' && css`
    width: ${isCollapsed ? theme.spacing.xl : theme.spacing['3xl']};
  `}
  
  ${size === 'sm' && css`
    width: ${isCollapsed ? theme.spacing.xl : theme.spacing['4xl']};
  `}
  
  ${size === 'md' && css`
    width: ${isCollapsed ? theme.spacing.xl : theme.spacing['5xl']};
  `}
  
  ${size === 'lg' && css`
    width: ${isCollapsed ? theme.spacing.xl : theme.spacing['6xl']};
  `}
  
  ${size === 'xl' && css`
    width: ${isCollapsed ? theme.spacing.xl : theme.spacing['7xl']};
  `}
  
  /* Variant variations */
  ${variant === 'primary' && css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.background.transparent};
    border-color: ${theme.colors.brand[600]};
  `}
  
  ${variant === 'secondary' && css`
    background-color: ${theme.colors.neutral[800]};
    color: ${theme.colors.background.transparent};
    border-color: ${theme.colors.neutral[900]};
  `}
  
  ${variant === 'light' && css`
    background-color: ${theme.colors.neutral[50]};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.neutral[200]};
  `}
  
  ${variant === 'dark' && css`
    background-color: ${theme.colors.neutral[900]};
    color: ${theme.colors.background.transparent};
    border-color: ${theme.colors.neutral[700]};
  `}
`;

/**
 * Creates sidebar item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Item size
 * @param {boolean} isActive - Whether item is active
 * @returns {string} CSS string for item styling
 */
export const createSidebarItemStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  isActive: boolean = false
): string => css`
  display: flex;
  align-items: center;
  padding: ${getSidebarItemPadding(theme, size)};
  margin: ${getSidebarItemMargin(theme, size)};
  border-radius: ${theme.radius.sm};
  color: ${isActive ? theme.colors.background.transparent : theme.colors.text.primary};
  background-color: ${isActive ? theme.colors.brand[500] : 'transparent'};
  text-decoration: none;
  font-size: ${getSidebarItemFontSize(theme, size)};
  font-weight: ${theme.typography.fontWeight.medium};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  position: relative;
  
  &:hover {
    background-color: ${isActive ? theme.colors.brand[600] : theme.colors.neutral[100]};
    color: ${isActive ? theme.colors.background.transparent : theme.colors.text.primary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
  
  &:active {
    transform: scale(0.98);
  }
  
  /* Disabled state */
  &[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
    
    &:hover {
      background-color: transparent;
      color: ${theme.colors.text.secondary};
    }
  }
`;

/**
 * Creates responsive styles for sidebar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    transform: translateX(-100%);
    margin-left: 0;
    margin-right: 0;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    width: 100%;
    height: 100vh;
    border-radius: 0;
  }
`;

/**
 * Creates sidebar section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section styling
 */
export const createSidebarSectionStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * Creates sidebar section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for section title styling
 */
export const createSidebarSectionTitleStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: ${theme.spacing.sm};
  border-bottom: 1px solid ${theme.colors.neutral[200]};
`;

/**
 * Creates sidebar divider styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for divider styling
 */
export const createSidebarDividerStyles = (theme: ThemeTokens): string => css`
  height: 1px;
  background-color: ${theme.colors.neutral[200]};
  margin: ${theme.spacing.md} 0;
`;

/**
 * Gets sidebar width based on size and collapsed state
 * @param {ComponentSize} size - Sidebar size
 * @param {boolean} isCollapsed - Whether sidebar is collapsed
 * @returns {string} Width value
 */
const getSidebarWidth = (size: ComponentSize, isCollapsed: boolean): string => {
  if (isCollapsed) {
    return '60px'; // Collapsed width
  }
  
  switch (size) {
    case 'xs':
      return '200px';
    case 'sm':
      return '240px';
    case 'md':
      return '280px';
    case 'lg':
      return '320px';
    case 'xl':
      return '360px';
    default:
      return '280px';
  }
};

/**
 * Gets sidebar item padding based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Item size
 * @returns {string} Padding value
 */
const getSidebarItemPadding = (theme: ThemeTokens, size: ComponentSize): string => {
  switch (size) {
    case 'xs':
      return `${theme.spacing.xs} ${theme.spacing.sm}`;
    case 'sm':
      return `${theme.spacing.sm} ${theme.spacing.md}`;
    case 'md':
      return `${theme.spacing.sm} ${theme.spacing.lg}`;
    case 'lg':
      return `${theme.spacing.md} ${theme.spacing.xl}`;
    case 'xl':
      return `${theme.spacing.md} ${theme.spacing.xl}`;
    default:
      return `${theme.spacing.sm} ${theme.spacing.lg}`;
  }
};

/**
 * Gets sidebar item margin based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Item size
 * @returns {string} Margin value
 */
const getSidebarItemMargin = (theme: ThemeTokens, size: ComponentSize): string => {
  switch (size) {
    case 'xs':
      return `${theme.spacing.xs} 0`;
    case 'sm':
      return `${theme.spacing.xs} 0`;
    case 'md':
      return `${theme.spacing.sm} 0`;
    case 'lg':
      return `${theme.spacing.md} 0`;
    case 'xl':
      return `${theme.spacing.md} 0`;
    default:
      return `${theme.spacing.sm} 0`;
  }
};

/**
 * Gets sidebar item font size based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Item size
 * @returns {string} Font size value
 */
const getSidebarItemFontSize = (theme: ThemeTokens, size: ComponentSize): string => {
  switch (size) {
    case 'xs':
      return theme.typography.fontSize.xs;
    case 'sm':
      return theme.typography.fontSize.sm;
    case 'md':
      return theme.typography.fontSize.base;
    case 'lg':
      return theme.typography.fontSize.lg;
    case 'xl':
      return theme.typography.fontSize.xl;
    default:
      return theme.typography.fontSize.base;
  }
};

/**
 * Gets sidebar background color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Sidebar variant
 * @returns {string} Background color value
 */
const getSidebarBackgroundColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
  switch (variant) {
    case 'primary':
      return theme.colors.brand[500];
    case 'secondary':
      return theme.colors.neutral[800];
    case 'success':
      return theme.colors.semantic.success;
    case 'warning':
      return theme.colors.semantic.warning;
    case 'danger':
      return theme.colors.semantic.error;
    case 'info':
      return theme.colors.semantic.info;
    case 'light':
      return theme.colors.neutral[50];
    case 'dark':
      return theme.colors.neutral[900];
    default:
      return theme.colors.background.primary;
  }
};
