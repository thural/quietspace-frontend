/**
 * LoadingOverlay Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for LoadingOverlay component with responsive design.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Size variants for loading overlay content
 */
type LoadingOverlaySize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Loading overlay variant types
 */
type LoadingOverlayVariant = 'spinner' | 'dots' | 'pulse' | 'skeleton';

/**
 * Spin keyframes for rotating spinner animation
 * @returns {string} Keyframe animation for spin effect
 */
export const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Fade-in animation keyframes for overlay entrance
 * @returns {string} Keyframe animation for fade-in effect
 */
export const fadeInKeyframes = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

/**
 * Creates overlay container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} visible - Whether overlay is visible
 * @param {number} blur - Blur intensity for backdrop (default: 0)
 * @param {string} overlayColor - Custom overlay color (optional)
 * @returns {string} CSS string for overlay container styling
 */
export const createOverlayContainerStyles = (
    theme: ThemeTokens,
    visible: boolean,
    blur: number = 0,
    overlayColor?: string
): string => css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${overlayColor ?? 'rgba(0, 0, 0, 0.5)'};
  backdrop-filter: ${blur > 0 ? `blur(${blur}px)` : 'none'};
  display: ${visible ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${visible ? fadeInKeyframes : 'none'} 0.3s ease-in-out;
`;

/**
 * Creates loading content container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoadingOverlaySize} size - Size variant for content (default: 'md')
 * @param {LoadingOverlayVariant} variant - Loading variant type (default: 'spinner')
 * @returns {string} CSS string for loading content container styling
 */
export const createLoadingContentStyles = (
    theme: ThemeTokens,
    size: LoadingOverlaySize = 'md',
    variant: LoadingOverlayVariant = 'spinner'
): string => {
    const sizeMap: Record<LoadingOverlaySize, string> = {
        sm: theme.spacing.lg,
        md: theme.spacing.xl,
        lg: theme.spacing.xxl,
        xl: theme.spacing.xxl
    };

    const padding = sizeMap[size] ?? sizeMap.md;

    return css`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${theme.spacing.md};
    padding: ${padding};
    background: ${theme.colors.background.primary};
    border-radius: ${theme.radius.lg};
    box-shadow: ${theme.shadows.xl};
    max-width: 90vw;
    max-height: 90vh;
  `;
};

/**
 * Creates spinner styles for loading overlay
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoadingOverlaySize} size - Size variant for spinner (default: 'md')
 * @param {string} color - Custom spinner color (optional)
 * @returns {string} CSS string for spinner styling
 */
export const createSpinnerStyles = (
    theme: ThemeTokens,
    size: LoadingOverlaySize = 'md',
    color?: string
): string => {
    const sizeMap: Record<LoadingOverlaySize, string> = {
        sm: '32px',
        md: '40px',
        lg: '48px',
        xl: '64px'
    };

    const spinnerSize = sizeMap[size] ?? sizeMap.md;
    const spinnerColor = color ?? theme.colors.brand[500];

    return css`
    width: ${spinnerSize};
    height: ${spinnerSize};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-top: ${theme.border.sm} solid ${spinnerColor};
    border-radius: 50%;
    animation: ${spinKeyframes} 1s linear infinite;
  `;
};

/**
 * Creates message styles for loading overlay
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoadingOverlaySize} size - Size variant for message (default: 'md')
 * @returns {string} CSS string for message styling
 */
export const createMessageStyles = (
    theme: ThemeTokens,
    size: LoadingOverlaySize = 'md'
): string => {
    const fontSizeMap: Record<LoadingOverlaySize, string> = {
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg,
        xl: theme.typography.fontSize.xl
    };

    const fontSize = fontSizeMap[size] ?? fontSizeMap.md;

    return css`
    color: ${theme.colors.text.primary};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-size: ${fontSize};
    font-weight: ${theme.typography.fontWeight.medium};
    text-align: center;
    margin-top: ${theme.spacing.sm};
    line-height: 1.4;
  `;
};

/**
 * Creates skeleton loader styles for loading overlay
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoadingOverlaySize} size - Size variant for skeleton (default: 'md')
 * @returns {string} CSS string for skeleton styling
 */
export const createSkeletonStyles = (
    theme: ThemeTokens,
    size: LoadingOverlaySize = 'md'
): string => {
    const sizeMap: Record<LoadingOverlaySize, { width: string; height: string }> = {
        sm: { width: '120px', height: '16px' },
        md: { width: '180px', height: '20px' },
        lg: { width: '240px', height: '24px' },
        xl: { width: '320px', height: '32px' }
    };

    const dimensions = sizeMap[size] ?? sizeMap.md;

    return css`
    width: ${dimensions.width};
    height: ${dimensions.height};
    background: ${theme.colors.background.tertiary};
    border-radius: ${theme.radius.sm};
    position: relative;
    overflow: hidden;
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        transparent 40%,
        ${theme.colors.background.secondary} 40%,
        ${theme.colors.background.secondary} 60%,
        transparent 60%
      );
      animation: ${spinKeyframes} 1.5s ease-in-out infinite;
    }
  `;
};

/**
 * Creates dots loader styles for loading overlay
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {LoadingOverlaySize} size - Size variant for dots (default: 'md')
 * @returns {string} CSS string for dots styling
 */
export const createDotsStyles = (
    theme: ThemeTokens,
    size: LoadingOverlaySize = 'md'
): string => {
    const sizeMap: Record<LoadingOverlaySize, string> = {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px'
    };

    const dotSize = sizeMap[size] ?? sizeMap.md;

    return css`
    display: flex;
    gap: ${theme.spacing.sm};
    
    .dot {
      width: ${dotSize};
      height: ${dotSize};
      border-radius: 50%;
      background: ${theme.colors.brand[500]};
      animation: ${fadeInKeyframes} 1.4s ease-in-out infinite both;
      
      &:nth-child(1) { animation-delay: -0.32s; }
      &:nth-child(2) { animation-delay: -0.16s; }
      &:nth-child(3) { animation-delay: 0s; }
    }
  `;
};

// Legacy exports for backward compatibility
/**
 * @deprecated Use createOverlayContainerStyles instead
 */
export const createContainerStyles = createOverlayContainerStyles;

/**
 * @deprecated Use createLoadingContentStyles instead
 */
export const createContentStyles = createLoadingContentStyles;
