/**
 * Example Component - Direct Theme Access Pattern
 * 
 * This demonstrates the new direct theme access pattern
 * that replaces utility functions with direct property access.
 */

import { THEME_DEFAULTS, OptionalTheme } from '@quiet-space/core-theming';

// BEFORE (Utility Function Pattern - DEPRECATED)
/*
import { getSpacing, getColor, getTypography } from '@quiet-space/core-theming';

export const OldComponentStyles = (theme: any) => css`
  padding: ${getSpacing(theme, 'md')};
  color: ${getColor(theme, 'text.primary')};
  font-size: ${getTypography(theme, 'fontSize.base')};
`;
*/

// AFTER (Direct Access Pattern - NEW STANDARD)
export const ComponentStyles = (theme?: OptionalTheme) => `
  /* Spacing - direct access with fallback */
  padding: ${theme?.spacing?.md || THEME_DEFAULTS.spacing.md};
  margin: ${theme?.spacing?.lg || THEME_DEFAULTS.spacing.lg};
  gap: ${theme?.spacing?.sm || THEME_DEFAULTS.spacing.sm};
  
  /* Colors - direct access with fallback */
  color: ${theme?.colors?.text?.primary || THEME_DEFAULTS.colors.text.primary};
  background-color: ${theme?.colors?.background?.primary || THEME_DEFAULTS.colors.background.primary};
  border-color: ${theme?.colors?.border?.medium || THEME_DEFAULTS.colors.border.medium};
  
  /* Typography - direct access with fallback */
  font-size: ${theme?.typography?.fontSize?.base || THEME_DEFAULTS.typography.fontSize.base};
  font-weight: ${theme?.typography?.fontWeight?.medium || THEME_DEFAULTS.typography.fontWeight.medium};
  font-family: ${theme?.typography?.fontFamily?.sans?.join(', ') || THEME_DEFAULTS.typography.fontFamily.sans.join(', ')};
  
  /* Radius - direct access with fallback */
  border-radius: ${theme?.radius?.md || THEME_DEFAULTS.radius.md};
  
  /* Border - direct access with fallback */
  border: ${theme?.border?.sm || THEME_DEFAULTS.border.sm} solid ${theme?.colors?.border?.medium || THEME_DEFAULTS.colors.border.medium};
  
  /* Shadows - direct access with fallback */
  box-shadow: ${theme?.shadows?.md || THEME_DEFAULTS.shadows.md};
  
  /* Breakpoints - direct access with fallback */
  @media (max-width: ${theme?.breakpoints?.md || THEME_DEFAULTS.breakpoints.md}) {
    padding: ${theme?.spacing?.sm || THEME_DEFAULTS.spacing.sm};
  }
`;

// Example with helper functions for better DX
export const createComponentStyles = (theme: OptionalTheme) => {
  const spacing = (key: keyof typeof THEME_DEFAULTS.spacing) =>
    theme?.spacing?.[key] || THEME_DEFAULTS.spacing[key];

  const color = (path: keyof typeof THEME_DEFAULTS.colors) =>
    theme?.colors?.[path] || THEME_DEFAULTS.colors[path];

  const typography = (path: keyof typeof THEME_DEFAULTS.typography) =>
    theme?.typography?.[path] || THEME_DEFAULTS.typography[path];

  return `
    padding: ${spacing('md')};
    color: ${color('text').primary};
    font-size: ${typography('fontSize').base};
    border-radius: ${theme?.radius?.md || THEME_DEFAULTS.radius.md};
  `;
};
