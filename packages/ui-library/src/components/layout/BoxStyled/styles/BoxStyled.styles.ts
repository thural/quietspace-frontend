/**
 * BoxStyled Component Styles
 * 
 * Enterprise Emotion CSS styles for BoxStyled component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for box container
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const boxContainerStyles = (theme: ThemeTokens) => css`
  display: block;
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  box-shadow: 0 2px 8px ${theme.shadows.sm};
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${theme.colors.border.dark};
    box-shadow: 0 4px 12px ${theme.shadows.md};
  }
  
  &:focus-within {
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px ${theme.colors.brand[200]}40;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;
