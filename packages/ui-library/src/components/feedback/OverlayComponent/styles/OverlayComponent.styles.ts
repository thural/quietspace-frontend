/**
 * OverlayComponent Component Styles
 * 
 * Enterprise Emotion CSS styles for the OverlayComponent component with
 * comprehensive theme integration and responsive design.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates overlay wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Overlay wrapper configuration options
 * @param {number} options.zIndex - Custom z-index value
 * @returns {string} CSS string for overlay wrapper styling
 */
export const createOverlayWrapperStyles = (
  theme: ThemeTokens,
  options: {
    zIndex?: number;
  } = {}
): string => {
  const { zIndex = 1000 } = options;

  return css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: ${zIndex};
    display: flex;
    align-items: center;
    justify-content: center;
  `;
};

/**
 * Creates overlay backdrop styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Backdrop configuration options
 * @param {number} options.opacity - Backdrop opacity
 * @param {number} options.blur - Backdrop blur amount
 * @returns {string} CSS string for overlay backdrop styling
 */
export const createOverlayBackdropStyles = (
  theme: ThemeTokens,
  options: {
    opacity?: number;
    blur?: number;
  } = {}
): string => {
  const { opacity = 0.5, blur = 2 } = options;

  return css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, ${opacity});
    backdrop-filter: blur(${blur}px);
  `;
};

/**
 * Creates overlay content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Content configuration options
 * @param {string} options.padding - Custom padding value
 * @param {string} options.radius - Custom border radius
 * @returns {string} CSS string for overlay content styling
 */
export const createOverlayContentStyles = (
  theme: ThemeTokens,
  options: {
    padding?: string;
    radius?: string;
  } = {}
): string => {
  const { padding = theme.spacing.lg, radius = theme.radius.md } = options;

  return css`
    position: relative;
    background-color: ${theme.colors.background.primary};
    border-radius: ${radius};
    box-shadow: ${theme.shadows.xl};
    max-width: 90vw;
    max-height: 90vh;
    overflow: auto;
    padding: ${padding};
  `;
};

/**
 * Creates overlay close button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Close button configuration options
 * @param {string} options.size - Button size
 * @returns {string} CSS string for overlay close button styling
 */
export const createOverlayCloseButtonStyles = (
  theme: ThemeTokens,
  options: {
    size?: string;
  } = {}
): string => {
  const { size = theme.typography.fontSize.xl } = options;

  return css`
    position: absolute;
    top: ${theme.spacing.xs};
    right: ${theme.spacing.xs};
    background: none;
    border: none;
    font-size: ${size};
    cursor: pointer;
    color: ${theme.colors.text.secondary};
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm || '4px'};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  `;
};

// Legacy exports for backward compatibility
/** @deprecated Use createOverlayWrapperStyles instead */
export const overlayWrapperStyles = createOverlayWrapperStyles;

/** @deprecated Use createOverlayBackdropStyles instead */
export const overlayBackdropStyles = createOverlayBackdropStyles;

/** @deprecated Use createOverlayContentStyles instead */
export const overlayContentStyles = createOverlayContentStyles;

/** @deprecated Use createOverlayCloseButtonStyles instead */
export const overlayCloseButtonStyles = createOverlayCloseButtonStyles;
