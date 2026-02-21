/**
 * Enterprise Input Component Styles
 * 
 * Enterprise-grade input styles using Emotion CSS with
 * theme integration. Includes custom styles for dynamic properties.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates custom input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} backgroundColor - Background color
 * @param {string} borderColor - Border color
 * @param {string} textColor - Text color
 * @returns {string} CSS string for styling
 */
export const createInputCustomStyles = (
  theme: ThemeTokens,
  backgroundColor?: string,
  borderColor?: string,
  textColor?: string
): string => css`
  ${backgroundColor && `background-color: ${backgroundColor};`}
  ${borderColor && `border-color: ${borderColor};`}
  ${textColor && `color: ${textColor};`}
`;

/**
 * Creates placeholder styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} placeholderColor - Placeholder color
 * @returns {string} CSS string for styling
 */
export const createPlaceholderStyles = (
  theme: ThemeTokens,
  placeholderColor?: string
): string => css`
  ${placeholderColor && `color: ${placeholderColor};`}
  &::placeholder {
    ${placeholderColor ? `color: ${placeholderColor};` : `color: ${theme.colors.text.tertiary};`}
  }
`;
