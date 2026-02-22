/**
 * Default Container Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates default container wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createDefaultContainerWrapperStyles = (theme: ThemeTokens): string => css`
    padding-top: ${theme.spacing.lg};
    
    & hr {
        border: none;
        height: 0.1px;
        background-color: ${theme.colors.border.medium};
        margin-top: ${theme.spacing.md};
    }
    
    &:not(:last-child) {
        border-bottom: 0.1px solid #ccc;
    }
`;