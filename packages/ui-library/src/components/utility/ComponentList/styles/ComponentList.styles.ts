/** @jsxImportSource @emotion/css */

/**
 * ComponentList Component Styles
 * 
 * Enterprise Emotion CSS styles for ComponentList component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for component list container
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const componentListContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.sm};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.sm};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xs};
  }
`;

/**
 * Generates styles for component list item
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const componentListItemStyles = (theme: ThemeTokens) => css`
  padding: ${theme.spacing.sm};
  border-bottom: 1px solid ${theme.colors.border.light};
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: ${theme.colors.background.secondary};
  }
`;
