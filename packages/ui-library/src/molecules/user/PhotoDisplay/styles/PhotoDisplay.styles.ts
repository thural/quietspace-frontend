/**
 * PhotoDisplay Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for PhotoDisplay component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for photo display
 */
export const photoDisplayContainerStyles = (
  theme: ThemeTokens
) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  background-color: ${theme.colors.background.secondary};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.lg};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
`;

/**
 * Photo image container styles
 */
export const photoDisplayImageContainerStyles = (
  theme: ThemeTokens
) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${theme.radius.md};
  overflow: hidden;
  box-shadow: 0 ${theme.spacing.sm} ${theme.spacing.md} ${theme.colors.border.medium};
`;

/**
 * Photo image styles
 */
export const photoDisplayImageStyles = (
  theme: ThemeTokens
) => css`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: ${theme.radius.md};
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:hover {
    transform: scale(1.02);
  }
`;

/**
 * No photo message styles
 */
export const photoDisplayNoPhotoStyles = (
  theme: ThemeTokens
) => css`
  text-align: center;
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  padding: ${theme.spacing.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.tertiary};
`;

/**
 * Loading placeholder styles
 */
export const photoDisplayLoadingStyles = (
  theme: ThemeTokens
) => css`
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    margin: -10px 0 0 -10px;
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-top: ${theme.border.sm} solid ${theme.colors.brand[500]};
    border-radius: 50%;
    animation: photoDisplaySpin 1s linear infinite;
  }
`;

/**
 * Responsive styles for mobile devices
 */
export const photoDisplayResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${photoDisplayContainerStyles(theme)} {
      min-height: 150px;
      padding: ${theme.spacing.md};
    }
    
    ${photoDisplayImageContainerStyles(theme)} {
      max-width: 100%;
    }
  }
`;

/**
 * Keyframes for loading animation
 */
export const photoDisplayKeyframes = css`
  @keyframes photoDisplaySpin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
