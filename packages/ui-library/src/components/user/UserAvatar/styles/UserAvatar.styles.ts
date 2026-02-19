/**
 * UserAvatar Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for UserAvatar component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for user avatar
 */
export const userAvatarContainerStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  color: string = 'black',
  radius: 'none' | 'sm' | 'md' | 'lg' | 'full' | 'round' = 'round',
  hasImage: boolean = false
) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${getUserAvatarSize(size)};
  height: ${getUserAvatarSize(size)};
  background-color: ${hasImage ? 'transparent' : getUserAvatarColor(theme, color)};
  color: ${hasImage ? 'transparent' : getUserAvatarTextColor(theme, color)};
  border-radius: ${getUserAvatarRadius(theme, radius)};
  font-size: ${getUserAvatarFontSize(theme, size)};
  font-weight: ${theme.typography.fontWeight.medium};
  border: ${hasImage ? `${theme.border.hairline} solid ${theme.colors.border.light}` : 'none'};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  user-select: none;

  &:hover {
    transform: scale(1.05);
    box-shadow: ${hasImage ?
    `0 ${theme.spacing.sm} ${theme.spacing.md} ${theme.shadows.md}` :
    'none'};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 ${theme.spacing.xs} ${theme.colors.brand[200]};
  }
`;

/**
 * Get user avatar size based on size variant
 */
const getUserAvatarSize = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
  const sizeMap = {
    xs: '24px',
    sm: '32px',
    md: '40px',
    lg: '48px',
    xl: '64px'
  };
  return sizeMap[size] || sizeMap.md;
};

/**
 * Get user avatar color based on color prop
 */
const getUserAvatarColor = (theme: ThemeTokens, color: string) => {
  const colorMap: { [key: string]: string } = {
    black: theme.colors.text.primary,
    white: theme.colors.text.inverse,
    primary: theme.colors.brand[500],
    secondary: theme.colors.background.secondary,
    success: theme.colors.semantic.success,
    warning: theme.colors.semantic.warning,
    error: theme.colors.semantic.error,
    info: theme.colors.semantic.info
  };
  return colorMap[color] || colorMap.black;
};

/**
 * Get user avatar text color based on background color
 */
const getUserAvatarTextColor = (theme: ThemeTokens, color: string) => {
  const textColorMap: { [key: string]: string } = {
    black: theme.colors.text.inverse,
    white: theme.colors.text.primary,
    primary: theme.colors.text.inverse,
    secondary: theme.colors.text.primary,
    success: theme.colors.text.inverse,
    warning: theme.colors.text.inverse,
    error: theme.colors.text.inverse,
    info: theme.colors.text.inverse
  };
  return textColorMap[color] || textColorMap.black;
};

/**
 * Get user avatar border radius based on radius prop
 */
const getUserAvatarRadius = (
  theme: ThemeTokens,
  radius: 'none' | 'sm' | 'md' | 'lg' | 'full' | 'round'
) => {
  const radiusMap = {
    none: '0',
    sm: theme.radius.sm,
    md: theme.radius.md,
    lg: theme.radius.lg,
    full: theme.radius.lg,
    round: '50%'
  };
  return radiusMap[radius] || radiusMap.round;
};

/**
 * Get user avatar font size based on size variant
 */
const getUserAvatarFontSize = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
) => {
  const fontSizeMap = {
    xs: theme.typography.fontSize.xs,
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg,
    xl: theme.typography.fontSize.xl
  };
  return fontSizeMap[size] || fontSizeMap.md;
};

/**
 * User avatar image styles
 */
export const userAvatarImageStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
) => css`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
`;

/**
 * User avatar text styles
 */
export const userAvatarTextStyles = (
  theme: ThemeTokens,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md'
) => css`
  font-size: ${getUserAvatarFontSize(theme, size)};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/**
 * Responsive styles for mobile devices
 */
export const userAvatarResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${userAvatarContainerStyles(theme, 'md', 'black', 'round', false)} {
      width: ${getUserAvatarSize('sm')};
      height: ${getUserAvatarSize('sm')};
      font-size: ${getUserAvatarFontSize(theme, 'sm')};
    }
  }
`;
