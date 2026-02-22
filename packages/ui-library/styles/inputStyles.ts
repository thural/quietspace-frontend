/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.base};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
  
  &:hover {
    border-color: ${theme.colors.border.dark};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${theme.colors.background.secondary};
  }
`;
