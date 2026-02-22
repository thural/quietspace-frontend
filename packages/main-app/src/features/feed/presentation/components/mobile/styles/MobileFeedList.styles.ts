/**
 * Mobile Feed List Component Styles - Enterprise Emotion CSS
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
 * Creates mobile feed container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createMobileFeedContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.secondary};
  min-height: 100vh;
  
  // Mobile optimizations
  -webkit-overflow-scrolling: touch;
  overflow-y: auto;
`;

/**
 * Creates mobile feed header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createMobileFeedHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.md};
  background: ${theme.colors.background.primary};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  position: sticky;
  top: 0;
  z-index: 10;
  
  h1 {
    margin: 0;
    font-size: ${theme.typography.fontSize.xl};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
  }
`;

/**
 * Creates mobile feed actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createMobileFeedActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  
  button {
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: ${theme.radius.sm};
    border: none;
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background: ${theme.colors.brand[600]};
    }
    
    &:active {
      transform: scale(0.95);
    }
  }
`;

/**
 * Creates mobile feed content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createMobileFeedContentStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Creates mobile loading styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading styling
 */
export const createMobileLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing.xl};
  
  .spinner {
    width: 40px;
    height: 40px;
    border: 4px solid ${theme.colors.border.light};
    border-top: 4px solid ${theme.colors.brand[500]};
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Creates mobile empty state styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for empty state styling
 */
export const createMobileEmptyStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing['3xl']} ${theme.spacing.lg};
  text-align: center;
  
  h2 {
    margin: 0 0 ${theme.spacing.md} 0;
    color: ${theme.colors.text.tertiary};
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.medium};
  }
  
  p {
    margin: 0;
    color: ${theme.colors.text.tertiary};
    font-size: ${theme.typography.fontSize.sm};
    line-height: 1.4;
  }
  
  button {
    margin-top: ${theme.spacing.md};
    padding: ${theme.spacing.md} ${theme.spacing.xl};
    border-radius: ${theme.radius.sm};
    border: none;
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background: ${theme.colors.brand[600]};
    }
  }
`;

// Legacy export for backward compatibility
/** @deprecated Use createMobileFeedContainerStyles instead */
export const MobileFeedContainer = 'legacy-mobile-feed-container';

/** @deprecated Use createMobileFeedHeaderStyles instead */
export const MobileFeedHeader = 'legacy-mobile-feed-header';

/** @deprecated Use createMobileFeedActionsStyles instead */
export const MobileFeedActions = 'legacy-mobile-feed-actions';

/** @deprecated Use createMobileFeedContentStyles instead */
export const MobileFeedContent = 'legacy-mobile-feed-content';

/** @deprecated Use createMobileLoadingStyles instead */
export const MobileLoading = 'legacy-mobile-loading';

/** @deprecated Use createMobileEmptyStyles instead */
export const MobileEmpty = 'legacy-mobile-empty';
