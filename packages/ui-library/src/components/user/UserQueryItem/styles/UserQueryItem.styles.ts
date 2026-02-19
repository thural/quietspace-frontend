/**
 * User Query Item Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for UserQueryItem component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Main UserQueryItem container styles
 */
export const userQueryItemContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.sm};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: pointer;
  position: relative;

  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

/**
 * User avatar container styles
 */
export const avatarContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * User details container styles
 */
export const detailsContainerStyles = (theme: ThemeTokens) => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Loading state styles
 */
export const loadingStyles = (theme: ThemeTokens) => css`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing.md};
  color: ${theme.colors.text.secondary};
  font-style: italic;
`;

/**
 * Disabled state styles (for own profile)
 */
export const disabledStyles = (theme: ThemeTokens) => css`
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;

  &:hover {
    transform: none;
    box-shadow: none;
    border-color: ${theme.colors.border.light};
  }
`;

/**
 * Responsive styles for mobile devices
 */
export const responsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: 768px) {
    padding: ${theme.spacing.xs};
    gap: ${theme.spacing.xs};
  }
`;
