/**
 * CenterContainer Component Styles
 * 
 * Enterprise-grade centering container styles using Emotion CSS with
 * theme integration. Includes flexbox centering and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates center container base styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const centerContainerBaseStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Creates center container responsive styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const centerContainerResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates center container variant styles using theme tokens
 * @param {string} variant - Container variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const centerContainerVariantStyles = (variant?: string, theme?: ThemeTokens): string => {
  const variants = {
    default: css``,
    fullscreen: css`
      width: 100vw;
      height: 100vh;
      position: fixed;
      top: 0;
      left: 0;
    `,
    inline: css`
      display: inline-flex;
    `,
  };

  return variants[variant as keyof typeof variants] || variants.default;
};
