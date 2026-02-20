/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates styles for text input component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createTextInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.base};
  font-family: ${theme.typography.fontFamily.sans.join(',')};
  color: ${theme.colors.text.primary};
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
  }
  
  &:hover:not(:focus) {
    border-color: ${theme.colors.border.dark};
  }
  
  &:disabled {
    background: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.tertiary};
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * @deprecated Use createTextInputStyles instead
 */
export const TextInputStyles = createTextInputStyles;
