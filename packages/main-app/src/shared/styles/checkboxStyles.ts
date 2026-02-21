/**
 * Checkbox Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates checkbox wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCheckboxWrapperStyles = (theme: ThemeTokens): string => css`
    display: flex;
    align-items: center;
    margin: ${theme.spacing.sm} 0;
`;

/**
 * Creates rounded checkbox styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createRoundedCheckboxStyles = (theme: ThemeTokens): string => css`
    width: 20px;
    height: 20px;
    appearance: none;
    background-color: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.round};
    outline: none;
    cursor: pointer;
    margin-right: 10px;
    position: relative;
    
    &:checked {
        background-color: ${theme.colors.brand[500]};
    }
    
    &:checked::before {
        content: "";
        display: block;
        width: 10px;
        height: 10px;
        background-color: ${theme.colors.brand[500]};
        border-radius: ${theme.radius.round};
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }
`;