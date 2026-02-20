/**
 * Sidebar Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Sidebar component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates sidebar container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'left' | 'right'} position - Sidebar position
 * @param {'light' | 'dark'} sidebarTheme - Sidebar theme variant
 * @param {'small' | 'medium' | 'large'} size - Sidebar size variant
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @param {boolean} fixed - Whether sidebar is fixed positioned
 * @returns {string} CSS string for sidebar container styling
 */
export const createSidebarContainerStyles = (
  theme: ThemeTokens,
  position: 'left' | 'right' = 'left',
  sidebarTheme: 'light' | 'dark' = 'light',
  size: 'small' | 'medium' | 'large' = 'medium',
  collapsed: boolean = false,
  fixed: boolean = true
): string => css`
  display: flex;
  flex-direction: column;
  background-color: ${sidebarTheme === 'dark' ?
    theme.colors.text.primary :
    theme.colors.background.primary};
  border-right: ${position === 'left' ?
    `${theme.border.sm} solid ${theme.colors.border.light}` :
    'none'};
  border-left: ${position === 'right' ?
    `${theme.border.sm} solid ${theme.colors.border.light}` :
    'none'};
  box-shadow: ${position === 'left' ?
    `${theme.spacing.sm} 0 ${theme.spacing.md} ${theme.shadows.sm}` :
    `-${theme.spacing.sm} 0 ${theme.spacing.md} ${theme.shadows.sm}`};
  transition: width ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  z-index: ${fixed ? 1000 : 1};
  height: 100vh;
  overflow: hidden;
  ${fixed ? css`
    position: fixed;
    top: 0;
    ${position}: 0;
  ` : css`
    position: relative;
  `}
`;

/**
 * Creates sidebar logo styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar logo styling
 */
export const createSidebarLogoStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  display: flex;
  align-items: center;
  padding: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  min-height: 60px;
  text-decoration: none;
  color: ${theme.colors.text.primary};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates sidebar logo image styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar logo image styling
 */
export const createSidebarLogoImageStyles = (theme: ThemeTokens): string => css`
  width: 32px;
  height: 32px;
  object-fit: cover;
  border-radius: ${theme.radius.sm};
`;

/**
 * Creates sidebar logo text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar logo text styling
 */
export const createSidebarLogoTextStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  margin-left: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates sidebar user info styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar user info styling
 */
export const createSidebarUserStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  display: flex;
  align-items: center;
  padding: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  text-decoration: none;
  color: ${theme.colors.text.primary};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates sidebar user avatar styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar user avatar styling
 */
export const createSidebarUserAvatarStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: ${theme.radius.full};
  margin-right: ${theme.spacing.sm};
`;

/**
 * Creates sidebar user info text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar user info text styling
 */
export const createSidebarUserInfoStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates sidebar user name styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar user name styling
 */
export const createSidebarUserNameStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  line-height: 1.2;
`;

/**
 * Creates sidebar user email styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar user email styling
 */
export const createSidebarUserEmailStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates sidebar content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar content styling
 */
export const createSidebarContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  overflow-y: auto;
  padding: ${theme.spacing.sm} 0;
`;

/**
 * Creates sidebar section styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar section styling
 */
export const createSidebarSectionStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates sidebar section header styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @param {boolean} collapsible - Whether section is collapsible
 * @returns {string} CSS string for sidebar section header styling
 */
export const createSidebarSectionHeaderStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false,
  collapsible: boolean = true
): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.md};
  cursor: ${collapsible ? 'pointer' : 'default'};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }
`;

/**
 * Creates sidebar section title content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar section title content styling
 */
export const createSidebarSectionTitleContentStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates sidebar section icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Icon size variant
 * @returns {string} CSS string for sidebar section icon styling
 */
export const createSidebarSectionIconStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  font-size: ${getSidebarIconSize(theme, size)};
  color: ${theme.colors.text.secondary};
`;

/**
 * Get sidebar icon size based on component size
 */
const getSidebarIconSize = (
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
 * Creates sidebar section title styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar section title styling
 */
export const createSidebarSectionTitleStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates sidebar section arrow styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar section arrow styling
 */
export const createSidebarSectionArrowStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.tertiary};
  transition: transform ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  transform: ${collapsed ? 'rotate(-90deg)' : 'rotate(0deg)'};
`;

/**
 * Creates sidebar section content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar section content styling
 */
export const createSidebarSectionContentStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.secondary};
  border-left: ${theme.border.md} solid ${theme.colors.brand[500]};
  margin-left: ${theme.spacing.md};
`;

/**
 * Creates sidebar footer styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar footer styling
 */
export const createSidebarFooterStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
): string => css`
  padding: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Creates sidebar toggle button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'left' | 'right'} position - Toggle button position
 * @param {boolean} collapsed - Whether sidebar is collapsed
 * @returns {string} CSS string for sidebar toggle button styling
 */
export const createSidebarToggleStyles = (
  theme: ThemeTokens,
  position: 'left' | 'right' = 'left',
  collapsed: boolean = false
): string => css`
  position: fixed;
  top: 50%;
  ${position}: ${collapsed ?
    (position === 'left' ? '60px' : 'calc(100% - 60px)') :
    (position === 'left' ? '280px' : 'calc(100% - 280px)')};
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.full};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  z-index: 1001;
  box-shadow: ${theme.shadows.md};

  &:hover {
    background-color: ${theme.colors.brand[600]};
    transform: translateY(-50%) scale(1.1);
  }
`;

/**
 * Creates responsive styles for mobile devices using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive sidebar styling
 */
export const createSidebarResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    .sidebar-container {
      width: 100%;
      transform: translateX(-100%);
    }
    
    .sidebar-container[data-collapsed="false"] {
      transform: translateX(0);
    }
    
    .sidebar-toggle {
      display: none;
    }
    
    .sidebar-section {
      margin-bottom: ${theme.spacing.md};
    }
    
    .sidebar-section-header {
      padding: ${theme.spacing.sm};
    }
    
    .sidebar-section-title {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .sidebar-section-icon {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .sidebar-section-arrow {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .sidebar-section-content {
      padding: ${theme.spacing.sm};
    }
    
    .sidebar-footer {
      padding: ${theme.spacing.sm};
    }
  }
`;

// ============================================================================
// LEGACY EXPORTS (Deprecated - Use create* functions instead)
// ============================================================================

/**
 * @deprecated Use createSidebarContainerStyles instead
 */
export const sidebarContainerStyles = createSidebarContainerStyles;

/**
 * @deprecated Use createSidebarLogoStyles instead
 */
export const sidebarLogoStyles = createSidebarLogoStyles;

/**
 * @deprecated Use createSidebarLogoImageStyles instead
 */
export const sidebarLogoImageStyles = createSidebarLogoImageStyles;

/**
 * @deprecated Use createSidebarLogoTextStyles instead
 */
export const sidebarLogoTextStyles = createSidebarLogoTextStyles;

/**
 * @deprecated Use createSidebarUserStyles instead
 */
export const sidebarUserStyles = createSidebarUserStyles;

/**
 * @deprecated Use createSidebarUserAvatarStyles instead
 */
export const sidebarUserAvatarStyles = createSidebarUserAvatarStyles;

/**
 * @deprecated Use createSidebarUserInfoStyles instead
 */
export const sidebarUserInfoStyles = createSidebarUserInfoStyles;

/**
 * @deprecated Use createSidebarUserNameStyles instead
 */
export const sidebarUserNameStyles = createSidebarUserNameStyles;

/**
 * @deprecated Use createSidebarUserEmailStyles instead
 */
export const sidebarUserEmailStyles = createSidebarUserEmailStyles;

/**
 * @deprecated Use createSidebarContentStyles instead
 */
export const sidebarContentStyles = createSidebarContentStyles;

/**
 * @deprecated Use createSidebarSectionStyles instead
 */
export const sidebarSectionStyles = createSidebarSectionStyles;

/**
 * @deprecated Use createSidebarSectionHeaderStyles instead
 */
export const sidebarSectionHeaderStyles = createSidebarSectionHeaderStyles;

/**
 * @deprecated Use createSidebarSectionTitleContentStyles instead
 */
export const sidebarSectionTitleContentStyles = createSidebarSectionTitleContentStyles;

/**
 * @deprecated Use createSidebarSectionIconStyles instead
 */
export const sidebarSectionIconStyles = createSidebarSectionIconStyles;

/**
 * @deprecated Use createSidebarSectionTitleStyles instead
 */
export const sidebarSectionTitleStyles = createSidebarSectionTitleStyles;

/**
 * @deprecated Use createSidebarSectionArrowStyles instead
 */
export const sidebarSectionArrowStyles = createSidebarSectionArrowStyles;

/**
 * @deprecated Use createSidebarSectionContentStyles instead
 */
export const sidebarSectionContentStyles = createSidebarSectionContentStyles;

/**
 * @deprecated Use createSidebarFooterStyles instead
 */
export const sidebarFooterStyles = createSidebarFooterStyles;

/**
 * @deprecated Use createSidebarToggleStyles instead
 */
export const sidebarToggleStyles = createSidebarToggleStyles;

/**
 * @deprecated Use createSidebarResponsiveStyles instead
 */
export const sidebarResponsiveStyles = createSidebarResponsiveStyles;
