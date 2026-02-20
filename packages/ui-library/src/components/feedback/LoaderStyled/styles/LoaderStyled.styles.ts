/**
 * LoaderStyled Component Styles
 * 
 * Emotion CSS styles for LoaderStyled component with
 * enterprise-grade theming and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates loader wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Loader wrapper configuration options
 * @param {string} options.padding - Custom padding value
 * @returns {string} CSS string for loader wrapper styling
 */
export const createLoaderWrapperStyles = (
  theme: ThemeTokens,
  options: {
    padding?: string;
  } = {}
): string => {
  const { padding = theme.spacing.sm } = options;

  return css`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${padding};
  `;
};

// Legacy exports for backward compatibility
/** @deprecated Use createLoaderWrapperStyles instead */
export const loaderWrapperStyles = createLoaderWrapperStyles;
