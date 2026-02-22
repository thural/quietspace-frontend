/**
 * Overlay Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates overlay wrapper styles using theme tokens
 * @returns {string} CSS string for styling
 */
export const createOverlayWrapperStyles = (): string => css`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1000;
`;

/**
 * Creates overlay styles using theme tokens
 * @returns {string} CSS string for styling
 */
export const createOverlayStyles = (): string => css`
    top: 0;
    left: 0;
    z-index: 1000;
    width: 100%;
    height: 100%;
    display: block;
    position: fixed;
    backdrop-filter: blur(32px);
    background-color: rgba(128, 128, 128, 0.1);
`;

/**
 * Creates overlay content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createOverlayContentStyles = (theme: ThemeTokens): string => css`
    position: relative;
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.background.primary};
    padding: ${theme.spacing.md};
`;

/**
 * Creates close button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCloseButtonStyles = (theme: ThemeTokens): string => css`
    border: none;
    cursor: pointer;
    background: none;
    position: absolute;
    font-size: ${theme.typography.fontSize.lg};
    top: ${theme.spacing.md};
    right: ${theme.spacing.md};
`;