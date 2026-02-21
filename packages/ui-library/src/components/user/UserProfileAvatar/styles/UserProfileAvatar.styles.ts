/** @jsxImportSource @emotion/css */

/**
 * User Profile Avatar Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for UserProfileAvatar component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Main avatar container styles
 */
export const avatarContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Avatar image styles
 */
export const avatarImageStyles = (theme: ThemeTokens, size: string = 'md') => css`
  width: ${size};
  height: ${size};
  object-fit: cover;
  border-radius: ${theme.radius.md};
  border: 2px solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Avatar fallback (initials) styles
 */
export const avatarFallbackStyles = (theme: ThemeTokens, size: string = 'md') => css`
  width: ${size};
  height: ${size};
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  font-weight: 600;
  border-radius: ${theme.radius.md};
  font-size: ${size === 'w-6 h-6' ? '12px' : size === 'w-8 h-8' ? '14px' : '16px'};
`;

/**
 * Status indicator container styles
 */
export const statusContainerStyles = (theme: ThemeTokens, position: string = 'bottom-right') => css`
  position: absolute;
  ${position}: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${theme.colors.background.primary};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Status indicator styles by status type
 */
export const statusStyles = (status: string, theme: ThemeTokens) => {
  const statusColors = {
    online: theme.colors.brand[500],
    offline: theme.colors.text.secondary,
    away: theme.colors.brand[500],
    busy: theme.colors.brand[500],
    invisible: 'transparent'
  };

  return css`
    background-color: ${statusColors[status as keyof typeof statusColors] || statusColors.offline};
    border-color: ${theme.colors.background.primary};
  `;
};

/**
 * User info container styles
 */
export const userInfoStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  margin-left: ${theme.spacing.xs};
`;

/**
 * User name styles
 */
export const userNameStyles = (theme: ThemeTokens) => css`
  font-size: 14px;
  font-weight: 500;
  color: ${theme.colors.text.primary};
  line-height: 1.2;
`;

/**
 * Username styles
 */
export const usernameStyles = (theme: ThemeTokens) => css`
  font-size: 12px;
  color: ${theme.colors.text.secondary};
  line-height: 1.4;
`;

/**
 * Hover effects
 */
export const hoverStyles = (theme: ThemeTokens) => css`
  &:hover {
    transform: scale(1.05);
    box-shadow: ${theme.shadows.md};
  }
`;

/**
 * Clickable cursor styles
 */
export const clickableStyles = (theme: ThemeTokens, isHovered: boolean = false) => css`
  cursor: pointer;
  ${isHovered ? 'opacity: 0.8;' : ''}
  ${hoverStyles(theme)}
`;

/**
 * Shape styles
 */
export const shapeStyles = (shape: string = 'circle') => {
  const shapes = {
    circle: 'rounded-full',
    square: 'rounded-none',
    rounded: 'rounded-lg'
  };

  return shapes[shape as keyof typeof shapes] || shapes.circle;
};
