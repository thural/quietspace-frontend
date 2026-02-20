/**
 * Input Component Styles - Enterprise Emotion CSS
 */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates input component styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for input styling
 */
export const createInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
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
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
  }
  
  &:disabled {
    background-color: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.secondary};
    cursor: not-allowed;
  }
`;

export const createTextAreaStyles = (theme: ThemeTokens) => css`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.base};
  font-family: inherit;
  resize: vertical;
  min-height: 80px;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
  
  &:hover {
    border-color: ${theme.colors.border.dark};
  }
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
  }
  
  &:disabled {
    background-color: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.secondary};
    cursor: not-allowed;
  }
`;

// Consolidated export for backward compatibility
export const InputStyles = {
  input: createInputStyles,
  textarea: createTextAreaStyles,
};

export default InputStyles;