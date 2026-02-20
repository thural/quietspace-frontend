/**
 * Wide Feed List Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates wide feed container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createWideFeedContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing['3xl']};
  background: ${theme.colors.background.secondary};
  min-height: 100vh;
  
  // Wide display optimizations
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(600px, 1fr));
  gap: ${theme.spacing.xl};
  align-content: center;
`;

/**
 * Creates wide feed header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createWideFeedHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.lg} ${theme.spacing['3xl']};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  margin-bottom: ${theme.spacing.xl};
  box-shadow: ${theme.shadows.sm};
  
  h1 {
    margin: 0;
    font-size: ${theme.typography.fontSize['3xl']};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
  }
`;

/**
 * Creates wide feed actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createWideFeedActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
  
  button {
    padding: ${theme.spacing.md} ${theme.spacing.xl};
    border-radius: ${theme.radius.sm};
    border: none;
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    min-width: 140px;
    
    &:hover {
      background: ${theme.colors.brand[600]};
      transform: translateY(-2px);
    }
    
    &:active {
      transform: translateY(0px);
    }
  }
`;

/**
 * Creates wide feed content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createWideFeedContentStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(600px, 1fr));
  gap: ${theme.spacing.xl};
  align-content: center;
`;

/**
 * Creates wide loading styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading styling
 */
export const createWideLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing['3xl']};
  
  .spinner {
    width: 48px;
    height: 48px;
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-top: ${theme.border.sm} solid ${theme.colors.brand[500]};
    border-radius: 50%;
    animation: spin 1.2s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates wide empty state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state styling
 */
export const createWideEmptyStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing['3xl']} ${theme.spacing.xl};
  text-align: center;
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.sm};
  
  h2 {
    margin: 0 0 ${theme.spacing.xl} 0;
    color: ${theme.colors.text.tertiary};
    font-size: ${theme.typography.fontSize.xl};
    font-weight: ${theme.typography.fontWeight.medium};
  }
  
  p {
    margin: 0 0 ${theme.spacing.md} 0;
    color: ${theme.colors.text.tertiary};
    font-size: ${theme.typography.fontSize.base};
    line-height: 1.5;
    max-width: 400px;
  }
  
  button {
    margin-top: ${theme.spacing.xl};
    padding: ${theme.spacing.md} ${theme.spacing.xl};
    border-radius: ${theme.radius.sm};
    border: none;
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background: ${theme.colors.brand[600]};
      transform: translateY(-2px);
    }
    
    &:active {
      transform: translateY(0px);
    }
  }
`;

// Legacy export for backward compatibility
/** @deprecated Use createWideFeedContainerStyles instead */
export const WideFeedContainer = 'legacy-wide-feed-container';

/** @deprecated Use createWideFeedHeaderStyles instead */
export const WideFeedHeader = 'legacy-wide-feed-header';

/** @deprecated Use createWideFeedActionsStyles instead */
export const WideFeedActions = 'legacy-wide-feed-actions';

/** @deprecated Use createWideFeedContentStyles instead */
export const WideFeedContent = 'legacy-wide-feed-content';

/** @deprecated Use createWideLoadingStyles instead */
export const WideLoading = 'legacy-wide-loading';

/** @deprecated Use createWideEmptyStyles instead */
export const WideEmpty = 'legacy-wide-empty';
