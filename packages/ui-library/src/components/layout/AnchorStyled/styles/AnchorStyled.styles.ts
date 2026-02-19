/**
 * AnchorStyled Component Styles
 * 
 * Enterprise Emotion CSS styles for AnchorStyled component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for anchor element
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const anchorStyles = (theme: ThemeTokens) => css`
  text-decoration: none;
  color: ${theme.colors.text.primary};
  cursor: pointer;
  transition: color ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-weight: inherit;
  font-size: inherit;
  
  &:hover {
    color: ${theme.colors.brand[500]};
    text-decoration: underline;
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[200]};
    outline-offset: 2px;
  }
  
  &:visited {
    color: ${theme.colors.text.secondary};
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 0.9em;
  }
`;
