/**
 * Clickable Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for Clickable component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for clickable text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for clickable styling
 */
export const createClickableTextStyles = (theme: ThemeTokens): string => css`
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

// Legacy export for backward compatibility
/** @deprecated Use createClickableTextStyles instead */
export const clickableTextStyles = (theme: ThemeTokens) => css`
  margin: 0;
  padding: ${theme.spacing.xs} 0;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: 500;
  color: ${theme.colors.text.primary};
  line-height: 1.4;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.xs};
  }
`;
