/**
 * Image Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for Image component with responsive features.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Image object fit variants
 */
type ImageObjectFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

/**
 * Image loading states
 */
type ImageLoadingState = 'lazy' | 'eager' | 'auto';

/**
 * Image variants
 */
type ImageVariant = 'default' | 'rounded' | 'circle' | 'thumbnail';

/**
 * Creates image styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ImageVariant} variant - Image variant (default: 'default')
 * @param {ImageObjectFit} objectFit - Object fit behavior (default: 'cover')
 * @returns {string} CSS string for image styling
 */
export const createImageStyles = (
  theme: ThemeTokens,
  variant: ImageVariant = 'default',
  objectFit: ImageObjectFit = 'cover'
): string => {
  const getBorderRadius = () => {
    switch (variant) {
      case 'rounded':
        return theme.radius.md;
      case 'circle':
        return theme.radius.full;
      case 'thumbnail':
        return theme.radius.sm;
      default:
        return '0';
    }
  };

  return css`
    width: 100%;
    height: 100%;
    object-fit: ${objectFit};
    border-radius: ${getBorderRadius()};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    display: block;
    
    &:hover {
      opacity: 0.9;
      transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    }
  `;
};

/**
 * Creates image container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ImageVariant} variant - Image variant (default: 'default')
 * @returns {string} CSS string for image container styling
 */
export const createImageContainerStyles = (
  theme: ThemeTokens,
  variant: ImageVariant = 'default'
): string => {
  const getContainerBorderRadius = () => {
    switch (variant) {
      case 'rounded':
        return theme.radius.md;
      case 'circle':
        return theme.radius.full;
      case 'thumbnail':
        return theme.radius.sm;
      default:
        return '0';
    }
  };

  return css`
    position: relative;
    overflow: hidden;
    border-radius: ${getContainerBorderRadius()};
    background: ${theme.colors.background.tertiary};
    
    ${variant === 'thumbnail' && css`
      padding: ${theme.spacing.xs};
      border: ${theme.border.sm} solid ${theme.colors.border.light};
      box-shadow: ${theme.shadows.sm};
    `}
  `;
};

/**
 * Creates image placeholder styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for image placeholder styling
 */
export const createImagePlaceholderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${theme.colors.background.tertiary};
  color: ${theme.colors.text.tertiary};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  border: ${theme.border.sm} dashed ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  
  &::before {
    content: '📷';
    font-size: ${theme.typography.fontSize.xl};
    margin-bottom: ${theme.spacing.xs};
  }
`;

/**
 * Creates image loading overlay styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading overlay styling
 */
export const createImageLoadingStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${theme.colors.background.primary}99;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.inverse};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  
  &::after {
    content: '';
    width: 20px;
    height: 20px;
    border: ${theme.border.sm} solid ${theme.colors.text.inverse};
    border-radius: 50%;
    border-top-color: transparent;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates image error state styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error state styling
 */
export const createImageErrorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.lg};
  background: ${theme.colors.semantic.error}08;
  border: ${theme.border.sm} solid ${theme.colors.semantic.error};
  border-radius: ${theme.radius.md};
  color: ${theme.colors.semantic.error};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  
  &::before {
    content: '⚠️';
    font-size: ${theme.typography.fontSize.xl};
    margin-bottom: ${theme.spacing.sm};
  }
`;

/**
 * Creates responsive image styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive image styling
 */
export const createResponsiveImageStyles = (theme: ThemeTokens): string => css`
  max-width: 100%;
  height: auto;
  
  @media (max-width: ${theme.breakpoints.md}) {
    max-height: 300px;
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    max-height: 200px;
  }
`;

// Legacy exports for backward compatibility
/**
 * @deprecated Use createImageStyles instead
 */
export const createStyles = createImageStyles;
