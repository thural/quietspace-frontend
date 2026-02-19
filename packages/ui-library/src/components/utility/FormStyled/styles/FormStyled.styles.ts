/**
 * FormStyled Styles
 * 
 * Enterprise Emotion CSS styles for FormStyled component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for form container
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const formContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  box-shadow: ${theme.shadows.sm};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    border-color: ${theme.colors.border.dark};
  }
  
  &:focus-within {
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px ${theme.colors.brand[200]}40;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
    gap: ${theme.spacing.sm};
  }
`;
