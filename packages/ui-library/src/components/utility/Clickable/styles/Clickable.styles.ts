/**
 * Clickable Component Styles
 * 
 * Enterprise Emotion CSS styles for Clickable component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for clickable text
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const clickableTextStyles = (theme: ThemeTokens) => css`
  margin: 0;
  padding: ${theme.spacing.xs} 0;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 500;
  color: ${theme.colors.text.primary};
  line-height: 1.4;
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.xs};
  }
`;
