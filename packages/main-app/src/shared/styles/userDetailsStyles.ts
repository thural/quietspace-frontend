/**
 * User Details Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates user details styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createUserDetailsStyles = (theme: ThemeTokens): string => css`
    color: ${theme.colors.text.primary};
    width: 100%;
    align-items: center;
    align-content: center;
    box-sizing: border-box;
    font-weight: ${theme.typography.fontWeight.normal};
    
    & .username {
        align-self: center;
        align-items: center;
        margin: 0 ${theme.spacing.sm};
        font-weight: ${theme.typography.fontWeight.bold};
    }
    
    & .email {
        max-width: 50%;
        align-self: center;
        align-items: center;
        margin: 0 ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.base};
        font-weight: ${theme.typography.fontWeight.normal};
    }
`;