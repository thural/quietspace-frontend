/**
 * FullLoadingOverlay Component Styles
 * 
 * Enterprise-grade full loading overlay styles using Emotion CSS with
 * theme integration. Includes backdrop, content, and blur effects.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

/** @jsxImportSource @emotion/css */
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Creates full loading overlay container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Loading overlay configuration options
 * @param {number} options.blur - Backdrop blur amount
 * @param {string} options.backgroundColor - Custom background color
 * @param {number} options.zIndex - Custom z-index value
 * @returns {string} CSS string for full loading overlay styling
 */
export const createFullLoadingOverlayStyles = (
  theme: ThemeTokens,
  options: {
    blur?: number;
    backgroundColor?: string;
    zIndex?: number;
  } = {}
): string => {
  const { blur = 0, backgroundColor, zIndex = 999 } = options;

  return css`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: ${backgroundColor || `${theme.colors.text.primary}10`};
    backdrop-filter: ${blur ? `blur(${blur}px)` : 'none'};
    z-index: ${zIndex};
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  `;
};

/**
 * Creates loading content container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Content container configuration options
 * @param {string} options.radius - Border radius value
 * @returns {string} CSS string for loading content container styling
 */
export const createLoadingContentStyles = (
  theme: ThemeTokens,
  options: {
    radius?: string;
  } = {}
): string => {
  const { radius = 'md' } = options;

  return css`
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
};

/**
 * Creates loading spinner styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Spinner configuration options
 * @param {string} options.size - Spinner size
 * @param {string} options.color - Custom spinner color
 * @returns {string} CSS string for loading spinner styling
 */
export const createLoadingSpinnerStyles = (
  theme: ThemeTokens,
  options: {
    size?: string;
    color?: string;
  } = {}
): string => {
  const { size = '40px', color = theme.colors.brand?.[500] || '#3b82f6' } = options;

  return css`
    width: ${size};
    height: ${size};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-top: ${theme.border.sm} solid ${color};
    border-radius: ${theme.radius.full};
    animation: ${spinKeyframes} 1s linear infinite;
  `;
};

/**
 * Creates loading message styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading message styling
 */
export const createLoadingMessageStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  text-align: center;
  margin: 0;
  line-height: 1.4;
`;

/**
 * Creates loading overlay hidden styles
 * @returns {string} CSS string for hidden overlay styling
 */
export const createLoadingOverlayHiddenStyles = (): string => css`
  opacity: 0;
  pointer-events: none;
`;

/**
 * Creates loading overlay visible styles
 * @returns {string} CSS string for visible overlay styling
 */
export const createLoadingOverlayVisibleStyles = (): string => css`
  opacity: 1;
  pointer-events: auto;
`;

// Legacy exports for backward compatibility
/** @deprecated Use createFullLoadingOverlayStyles instead */
export const fullLoadingOverlayStyles = createFullLoadingOverlayStyles;

/** @deprecated Use createLoadingContentStyles instead */
export const loadingContentStyles = createLoadingContentStyles;

/** @deprecated Use createLoadingSpinnerStyles instead */
export const loadingSpinnerStyles = createLoadingSpinnerStyles;

/** @deprecated Use createLoadingMessageStyles instead */
export const loadingMessageStyles = createLoadingMessageStyles;

/** @deprecated Use createLoadingOverlayHiddenStyles instead */
export const loadingOverlayHiddenStyles = createLoadingOverlayHiddenStyles;

/** @deprecated Use createLoadingOverlayVisibleStyles instead */
export const loadingOverlayVisibleStyles = createLoadingOverlayVisibleStyles;
