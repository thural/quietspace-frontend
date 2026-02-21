/**
 * Container Component Inline Styles
 * 
 * Enterprise-grade styles to replace inline styles in Container component.
 * Uses @emotion/css with theme integration for dynamic properties.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} verticalAlign - Vertical alignment
 * @param {string} horizontalAlign - Horizontal alignment
 * @param {string} padding - Padding size
 * @param {string} size - Container size
 * @param {string} margin - Margin size
 * @param {string} overflow - Overflow behavior
 * @param {string} borderRadius - Border radius
 * @param {string} variant - Container variant
 * @param {string} boxShadow - Box shadow
 * @param {string} backgroundColor - Background color
 * @returns {string} CSS string for styling
 */
export const createContainerInlineStyles = (
  theme: ThemeTokens,
  verticalAlign?: string,
  horizontalAlign?: string,
  padding?: string,
  size?: string,
  margin?: string,
  overflow?: string,
  borderRadius?: string,
  variant?: string,
  boxShadow?: string,
  backgroundColor?: string
): string => css`
  display: flex;
  flex-direction: column;
  align-items: ${
    verticalAlign === 'center' ? 'center' : 
    verticalAlign === 'start' ? 'flex-start' : 
    verticalAlign === 'end' ? 'flex-end' : 'stretch'
  };
  justify-content: ${
    horizontalAlign === 'center' ? 'center' : 
    horizontalAlign === 'start' ? 'flex-start' : 
    horizontalAlign === 'end' ? 'flex-end' : 'stretch'
  };
  gap: ${
    padding === 'xs' ? theme.spacing.xs : 
    padding === 'sm' ? theme.spacing.sm : 
    padding === 'md' ? theme.spacing.md : 
    padding === 'lg' ? theme.spacing.lg : 
    padding === 'xl' ? theme.spacing.xl : 
    theme.spacing.md
  };
  width: ${
    size === 'sm' ? '300px' : 
    size === 'md' ? '500px' : 
    size === 'lg' ? '700px' : 
    size === 'xl' ? '900px' : 
    '500px'
  };
  height: ${
    size === 'sm' ? '200px' : 
    size === 'md' ? '300px' : 
    size === 'lg' ? '400px' : 
    size === 'xl' ? '500px' : 
    '300px'
  };
  margin: ${
    margin === 'none' ? '0' : 
    margin === 'sm' ? theme.spacing.sm : 
    margin === 'md' ? theme.spacing.md : 
    margin === 'lg' ? theme.spacing.lg : 
    margin === 'xl' ? theme.spacing.xl : 
    theme.spacing.md
  };
  padding: ${
    padding === 'xs' ? theme.spacing.xs : 
    padding === 'sm' ? theme.spacing.sm : 
    padding === 'md' ? theme.spacing.md : 
    padding === 'lg' ? theme.spacing.lg : 
    padding === 'xl' ? theme.spacing.xl : 
    theme.spacing.md
  };
  overflow: ${overflow === 'hidden' ? 'hidden' : overflow === 'scroll' ? 'auto' : 'visible'};
  border-radius: ${borderRadius || '0'};
  border: ${variant === 'outlined' ? `1px solid ${theme.colors.border.light}` : 'none'};
  box-shadow: ${boxShadow || 'none'};
  background-color: ${backgroundColor || 'transparent'};
  transition: all 0.2s ease;
`;
