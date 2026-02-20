/**
 * AnchorStyled Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for AnchorStyled component
 * with theme integration, hover states, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * AnchorStyled component variants
 */
type AnchorVariant = 'default' | 'primary' | 'secondary' | 'muted';

type AnchorSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Creates base anchor styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createAnchorStyles = (theme: ThemeTokens): string => css`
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

/**
 * Creates variant styles for anchor elements using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AnchorVariant} variant - Style variant for the anchor
 * @returns {string} CSS string for styling
 */
export const createAnchorVariantStyles = (
  theme: ThemeTokens,
  variant: AnchorVariant = 'default'
): string => css`
  ${(() => {
    switch (variant) {
      case 'primary':
        return css`
          color: ${theme.colors.brand[500]};
          font-weight: ${theme.typography.fontWeight.medium};
          
          &:hover {
            color: ${theme.colors.brand[600]};
            text-decoration: underline;
          }
          
          &:visited {
            color: ${theme.colors.brand[400]};
          }
        `;
      case 'secondary':
        return css`
          color: ${theme.colors.text.secondary};
          
          &:hover {
            color: ${theme.colors.text.primary};
            text-decoration: underline;
          }
          
          &:visited {
            color: ${theme.colors.text.tertiary};
          }
        `;
      case 'muted':
        return css`
          color: ${theme.colors.text.tertiary};
          
          &:hover {
            color: ${theme.colors.text.secondary};
            text-decoration: underline;
          }
          
          &:visited {
            color: ${theme.colors.text.tertiary};
          }
        `;
      default:
        return css``;
    }
  })()};
`;

/**
 * Creates size variant styles for anchor elements using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {AnchorSize} size - Size variant for the anchor
 * @returns {string} CSS string for styling
 */
export const createAnchorSizeStyles = (
  theme: ThemeTokens,
  size: AnchorSize = 'md'
): string => css`
  ${(() => {
    switch (size) {
      case 'xs':
        return css`
          font-size: ${theme.typography.fontSize.xs};
        `;
      case 'sm':
        return css`
          font-size: ${theme.typography.fontSize.sm};
        `;
      case 'md':
        return css`
          font-size: ${theme.typography.fontSize.base};
        `;
      case 'lg':
        return css`
          font-size: ${theme.typography.fontSize.lg};
        `;
      case 'xl':
        return css`
          font-size: ${theme.typography.fontSize.xl};
        `;
      default:
        return css`
          font-size: ${theme.typography.fontSize.base};
        `;
    }
  })()};
`;

/**
 * Creates disabled styles for anchor elements using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createAnchorDisabledStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.tertiary};
  cursor: not-allowed;
  pointer-events: none;
  text-decoration: none;
  
  &:hover {
    color: ${theme.colors.text.tertiary};
    text-decoration: none;
  }
  
  &:focus {
    outline: none;
  }
`;

/**
 * Creates external link styles for anchor elements using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createAnchorExternalStyles = (theme: ThemeTokens): string => css`
  &::after {
    content: '↗';
    display: inline-block;
    margin-left: ${theme.spacing.xs};
    font-size: 0.8em;
    opacity: 0.7;
    transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }
  
  &:hover::after {
    opacity: 1;
  }
`;

/**
 * Creates underline styles for anchor elements using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} underline - Whether to show underline
 * @returns {string} CSS string for styling
 */
export const createAnchorUnderlineStyles = (
  theme: ThemeTokens,
  underline: boolean = false
): string => css`
  ${underline ? css`
    text-decoration: underline;
    
    &:hover {
      text-decoration: none;
    }
  ` : css`
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  `}
`;

/**
 * @deprecated Use createAnchorStyles instead
 */
export const anchorStyles = createAnchorStyles;
