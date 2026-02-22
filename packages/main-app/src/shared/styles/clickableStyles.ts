/**
 * Clickable Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Clickable style properties interface
 */
export interface ClickableStyleProps {
    fontSize?: string;
    fontWeight?: string;
    padding?: string;
}

/**
 * Creates clickable styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ClickableStyleProps} props - Clickable style properties
 * @returns {string} CSS string for styling
 */
export const createClickableStyles = (theme: ThemeTokens, props: ClickableStyleProps): string => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: ${props?.fontSize || 'inherit'};
    font-weight: ${props?.fontWeight || 'inherit'};
    padding: ${props?.padding || `${theme.spacing.sm} ${theme.spacing.sm}`};
    height: ${theme.spacing.md};
    
    &:hover {
        background: ${theme.colors.background.secondary};
        border-radius: ${theme.radius.sm};
        box-sizing: border-box;
    }
    
    & a, a:hover, a:focus, a:active {
        color: inherit;
        text-decoration: none;
    }
    
    & p {
        margin: 0;
        padding: 0;
        line-height: 0;
        align-self: center;
    }
`;