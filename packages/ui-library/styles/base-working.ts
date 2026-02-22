/**
 * Enterprise Base Styled Components - Working Version - Emotion CSS
 * 
 * Simple styled components that work with the existing theme system.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates simple base container component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseContainerStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
`;

/**
 * Creates simple base button component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseButtonStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  
  /* Default styling */
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.base};
  border-radius: ${theme.radius.md};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    opacity: 0.8;
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }
`;

// Legacy exports for backward compatibility
export const BaseContainer = createBaseContainerStyles;
export const BaseButton = createBaseButtonStyles;
