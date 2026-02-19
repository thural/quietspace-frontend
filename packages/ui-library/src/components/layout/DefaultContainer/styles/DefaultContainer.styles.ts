/**
 * DefaultContainer Component Styles
 * 
 * Enterprise Emotion CSS styles for DefaultContainer component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for default container wrapper
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const defaultContainerWrapperStyles = (theme: ThemeTokens) => css`
  padding-top: ${theme.spacing.xl};
  
  & hr {
    border: none;
    height: 0.1px;
    background: ${theme.colors.border.medium};
    margin-top: ${theme.spacing.md};
  }
  
  &:not(:last-child) {
    border-bottom: ${theme.border.hairline} solid ${theme.colors.border.light};
  }
  
  // Responsive design
  @media (max-width: 768px) {
    padding-top: ${theme.spacing.lg};
  }
`;
