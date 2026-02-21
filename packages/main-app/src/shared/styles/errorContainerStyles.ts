/**
 * Error Container Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates error container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorContainerStyles = (theme: ThemeTokens): string => css`
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    flex-direction: row;
    box-sizing: border-box;
    justify-content: center;
    padding: ${theme.spacing.lg};
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.secondary};
    border: 1px solid ${theme.colors.background.secondary};
    border-radius: ${theme.radius.sm};
    gap: ${theme.spacing.md};
    
    & svg {
        font-size: 3rem;
        margin: ${theme.spacing.md};
    }
`;