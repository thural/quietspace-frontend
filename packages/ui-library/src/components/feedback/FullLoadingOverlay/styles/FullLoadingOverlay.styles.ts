/**
 * FullLoadingOverlay Component Styles
 * 
 * Enterprise-grade full loading overlay styles using Emotion CSS with
 * theme integration. Includes backdrop, content, and blur effects.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Full loading overlay container styles
 */
export const fullLoadingOverlayStyles = (theme: ThemeTokens, options: {
  blur?: number;
  backgroundColor?: string;
  zIndex?: number;
} = {}) => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${options.backgroundColor || `${theme.colors.text.primary}10`};
  backdrop-filter: ${options.blur ? `blur(${options.blur}px)` : 'none'};
  z-index: ${options.zIndex || 999};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
`;

/**
 * Loading content container styles
 */
export const loadingContentStyles = (theme: ThemeTokens, radius?: string) => css`
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius[radius as keyof typeof theme.radius] || theme.radius.md};
  padding: ${theme.spacing.xl};
  box-shadow: ${theme.shadows.lg};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  max-width: 90vw;
  max-height: 90vh;
`;

/**
 * Loading spinner container styles
 */
export const loadingSpinnerStyles = (theme: ThemeTokens) => css`
  width: 40px;
  height: 40px;
  border: 3px solid ${theme.colors.border.light};
  border-top: 3px solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Loading message styles
 */
export const loadingMessageStyles = (theme: ThemeTokens) => css`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  text-align: center;
  margin: 0;
  line-height: 1.4;
`;

/**
 * Loading overlay hidden styles
 */
export const loadingOverlayHiddenStyles = css`
  opacity: 0;
  pointer-events: none;
`;

/**
 * Loading overlay visible styles
 */
export const loadingOverlayVisibleStyles = css`
  opacity: 1;
  pointer-events: auto;
`;
