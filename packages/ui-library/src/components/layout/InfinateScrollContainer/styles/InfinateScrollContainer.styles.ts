/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base container styles for infinite scroll container using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Container configuration options
 * @param {string} options.minHeight - Minimum height of container
 * @param {string} options.width - Container width
 * @returns {string} CSS string for infinite scroll container base styling
 */
export const createInfinateScrollContainerBaseStyles = (
  theme: ThemeTokens,
  options: {
    minHeight?: string;
    width?: string;
  } = {}
): string => {
  const { minHeight = '100vh', width = '100%' } = options;

  return css`
    position: relative;
    width: ${width};
    min-height: ${minHeight};
    display: flex;
    flex-direction: column;
  `;
};

/**
 * Creates scroll trigger container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Trigger configuration options
 * @param {string} options.height - Trigger height
 * @param {boolean} options.visible - Whether trigger is visible
 * @returns {string} CSS string for scroll trigger styling
 */
export const createScrollTriggerStyles = (
  theme: ThemeTokens,
  options: {
    height?: string;
    visible?: boolean;
  } = {}
): string => {
  const { height = theme.spacing.xl, visible = false } = options;

  return css`
    width: 100%;
    height: ${height};
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: ${visible ? 1 : 0};
    pointer-events: ${visible ? 'auto' : 'none'};
  `;
};

/**
 * Creates loading indicator container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Loading container configuration options
 * @param {string} options.padding - Container padding
 * @param {string} options.width - Container width
 * @returns {string} CSS string for loading container styling
 */
export const createLoadingContainerStyles = (
  theme: ThemeTokens,
  options: {
    padding?: string;
    width?: string;
  } = {}
): string => {
  const { padding = theme.spacing.lg, width = '100%' } = options;

  return css`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${padding};
    width: ${width};
  `;
};

/**
 * Creates loading spinner styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Spinner configuration options
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} options.size - Spinner size
 * @param {string} options.color - Spinner color
 * @returns {string} CSS string for loading spinner styling
 */
export const createLoadingSpinnerStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    color?: string;
  } = {}
): string => {
  const { size = 'sm', color = theme.colors.brand?.[500] || '#3b82f6' } = options;

  return css`
    width: ${getLoadingSize(size)};
    height: ${getLoadingSize(size)};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    border-top: ${theme.border.sm} solid ${color};
    border-radius: 50%;
    animation: spin 1s linear infinite;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
};

/**
 * Get loading spinner size based on size prop
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} size - Size variant
 * @returns {string} Size in pixels
 */
const getLoadingSize = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl'): string => {
  const sizeMap = {
    xs: '16px',
    sm: '20px',
    md: '24px',
    lg: '32px',
    xl: '40px'
  };
  return sizeMap[size] || sizeMap.sm;
};

/**
 * Creates responsive styles for mobile devices using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Responsive configuration options
 * @param {string} options.triggerHeight - Trigger height on mobile
 * @param {string} options.loadingPadding - Loading container padding on mobile
 * @returns {string} CSS string for responsive styling
 */
export const createInfinateScrollResponsiveStyles = (
  theme: ThemeTokens,
  options: {
    triggerHeight?: string;
    loadingPadding?: string;
  } = {}
): string => {
  const { triggerHeight = theme.spacing.lg, loadingPadding = theme.spacing.md } = options;

  return css`
    @media (max-width: ${theme.breakpoints.sm}) {
      .scroll-trigger {
        height: ${triggerHeight};
      }
      
      .loading-container {
        padding: ${loadingPadding};
      }
    }
    
    @media (max-width: ${theme.breakpoints.xs}) {
      .loading-container {
        padding: ${theme.spacing.sm};
      }
    }
  `;
};
