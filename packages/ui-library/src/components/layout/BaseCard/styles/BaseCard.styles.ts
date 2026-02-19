/**
 * BaseCard Component Styles
 * 
 * Enterprise Emotion CSS styles for BaseCard component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for base card container
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const baseCardContainerStyles = (theme: ThemeTokens) => css`
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  box-shadow: ${theme.shadows.sm};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: ${theme.shadows.md};
    border-color: ${theme.colors.border.dark};
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;
