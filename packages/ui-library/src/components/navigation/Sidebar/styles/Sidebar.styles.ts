/**
 * Sidebar Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Sidebar component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for sidebar
 */
export const sidebarContainerStyles = (
  theme: ThemeTokens,
  position: 'left' | 'right' = 'left',
  sidebarTheme: 'light' | 'dark' = 'light',
  size: 'small' | 'medium' | 'large' = 'medium',
  collapsed: boolean = false,
  fixed: boolean = true
) => css`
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
 * Sidebar logo styles
 */
export const sidebarLogoStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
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
 * Sidebar logo image styles
 */
export const sidebarLogoImageStyles = (theme: ThemeTokens) => css`
  width: 32px;
  height: 32px;
  object-fit: cover;
  border-radius: ${theme.radius.sm};
`;

/**
 * Sidebar logo text styles
 */
export const sidebarLogoTextStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
  margin-left: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Sidebar user info styles
 */
export const sidebarUserStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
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
 * Sidebar user avatar styles
 */
export const sidebarUserAvatarStyles = (theme: ThemeTokens) => css`
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: ${theme.radius.full};
  margin-right: ${theme.spacing.sm};
`;

/**
 * Sidebar user info text styles
 */
export const sidebarUserInfoStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Sidebar user name styles
 */
export const sidebarUserNameStyles = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  line-height: 1.2;
`;

/**
 * Sidebar user email styles
 */
export const sidebarUserEmailStyles = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Sidebar content styles
 */
export const sidebarContentStyles = (theme: ThemeTokens) => css`
  flex: 1;
  overflow-y: auto;
  padding: ${theme.spacing.sm} 0;
`;

/**
 * Sidebar section styles
 */
export const sidebarSectionStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Sidebar section header styles
 */
export const sidebarSectionHeaderStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false,
  collapsible: boolean = true
) => css`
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
 * Sidebar section title content styles
 */
export const sidebarSectionTitleContentStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Sidebar section icon styles
 */
export const sidebarSectionIconStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
) => css`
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
 * Sidebar section title styles
 */
export const sidebarSectionTitleStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Sidebar section arrow styles
 */
export const sidebarSectionArrowStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.tertiary};
  transition: transform ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  transform: ${collapsed ? 'rotate(-90deg)' : 'rotate(0deg)'};
`;

/**
 * Sidebar section content styles
 */
export const sidebarSectionContentStyles = (theme: ThemeTokens) => css`
  background-color: ${theme.colors.background.secondary};
  border-left: ${theme.border.md} solid ${theme.colors.brand[500]};
  margin-left: ${theme.spacing.md};
`;

/**
 * Sidebar footer styles
 */
export const sidebarFooterStyles = (
  theme: ThemeTokens,
  collapsed: boolean = false
) => css`
  padding: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  opacity: ${collapsed ? 0 : 1};
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Sidebar toggle button styles
 */
export const sidebarToggleStyles = (
  theme: ThemeTokens,
  position: 'left' | 'right' = 'left',
  collapsed: boolean = false
) => css`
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
 * Responsive styles for mobile devices
 */
export const sidebarResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.md}) {
    ${sidebarContainerStyles(theme, 'left', 'light', 'medium', false, true)} {
      width: 100%;
      transform: translateX(-100%);
    }
    
    ${sidebarContainerStyles(theme, 'left', 'light', 'medium', false, true)}[data-collapsed="false"] {
      transform: translateX(0);
    }
    
    ${sidebarToggleStyles(theme, 'left', false)} {
      display: none;
    }
  }
`;
