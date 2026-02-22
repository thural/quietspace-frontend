/**
 * List Menu Component Styles - Enterprise @emotion/css
 * 
 * Migrated from react-jss to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Menu list style properties interface
 */
export interface MenuListStyleProps {
    iconSize?: string;
    width?: string;
    position?: string;
    fontWeight?: string;
    radius?: string;
    padding?: string;
    fontSize?: string;
}

/**
 * Creates menu icon styles using theme tokens
 * @param {MenuListStyleProps} props - Menu list style properties
 * @returns {string} CSS string for styling
 */
export const createMenuIconStyles = (props: MenuListStyleProps): string => css`
    margin: 0;
    padding: 0;
    display: flex;
    cursor: pointer;
    position: relative;
    align-items: center;
    font-size: ${props?.iconSize || 'inherit'};
`;

/**
 * Creates menu overlay styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMenuOverlayStyles = (): string => css`
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1000;
    width: 100vw;
    height: 100vh;
    display: none;
    position: fixed;
`;

/**
 * Creates menu list styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {MenuListStyleProps} props - Menu list style properties
 * @returns {string} CSS string for styling
 */
export const createMenuListStyles = (theme: ThemeTokens, props: MenuListStyleProps): string => css`
    top: 0;
    right: 0;
    margin: 0;
    display: none;
    cursor: pointer;
    height: fit-content;
    box-sizing: border-box;
    color: ${theme.colors.text.primary};
    z-index: 999;
    width: ${props?.width || '10rem'};
    box-shadow: ${theme.shadows.md};
    position: ${props?.position || 'absolute'};
    font-weight: ${props?.fontWeight || theme.typography.fontWeight.normal};
    background-color: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.medium};
    border-radius: ${props?.radius || theme.radius.md};
    bottom: ${theme.spacing.md};
    padding: ${props?.padding || theme.spacing.sm};
    font-size: ${props?.fontSize || theme.typography.fontSize.base};
`;