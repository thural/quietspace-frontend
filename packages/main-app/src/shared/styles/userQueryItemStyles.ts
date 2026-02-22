/**
 * User Query Item Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates user card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createUserCardStyles = (theme: ThemeTokens): string => css`
    width: 100%;
    display: flex;
    align-items: center;
    margin: ${theme.spacing.sm} 0;
    
    & button {
        color: ${theme.colors.text.primary};
        width: 8rem;
        height: 2rem;
        display: block;
        cursor: pointer;
        margin-left: auto;
        border: 1px solid #afafaf;
        border-radius: ${theme.radius.sm};
        background-color: ${theme.colors.background.primary};
        font-size: ${theme.typography.fontSize.sm};
        font-weight: ${theme.typography.fontWeight.normal};
        padding: 0 ${theme.spacing.md};
    }
`;