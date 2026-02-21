/** @jsxImportSource @emotion/css */

/**
 * PrivateBlock Component Styles
 * 
 * Enterprise Emotion CSS styles for PrivateBlock component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for private block container
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const privateBlockContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  border-radius: ${theme.radius.lg};
  background: ${theme.colors.background.secondary};
  border: 2px dashed ${theme.colors.border.medium};
  box-shadow: ${theme.shadows.md};
  text-align: center;
  min-height: 200px;
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
    min-height: 150px;
  }
`;

/**
 * Generates styles for private block icon
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const privateBlockIconStyles = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.xl};
  color: ${theme.colors.brand[500]};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Generates styles for private block message
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const privateBlockMessageStyles = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: 500;
  color: ${theme.colors.text.secondary};
  margin: 0;
  line-height: 1.4;
`;

/**
 * Generates styles for private block content area
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const privateBlockContentStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
`;
