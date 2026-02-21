/** @jsxImportSource @emotion/css */
/**
 * FollowToggle Component Styles
 * 
 * Enterprise Emotion CSS styles for the FollowToggle component
 * following theme system patterns and responsive design.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for follow toggle button
 * 
 * @param theme - Enhanced theme object
 * @param isFollowing - Whether user is currently being followed
 * @returns CSS object for styled component
 */
export const followToggleStyles = (theme: ThemeTokens, isFollowing?: boolean) => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  border: 1px solid ${isFollowing ? theme.colors.brand[500] : theme.colors.brand[500]};
  background: ${isFollowing ? theme.colors.brand[500] : 'transparent'};
  color: ${isFollowing ? theme.colors.text.inverse : theme.colors.brand[500]};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  user-select: none;
  
  &:hover {
    ${isFollowing ? css`
      background: ${theme.colors.brand[500]};
      border-color: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
    ` : css`
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
    `}
    
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.md};
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: ${theme.shadows.sm};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  }
`;
