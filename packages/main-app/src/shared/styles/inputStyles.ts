/**
 * Input Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates input field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for input field styling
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
    color: #999999;
    cursor: not-allowed;
  }
`;

/**
 * Creates textarea field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for textarea field styling
 */
export const createTextAreaStyles = (theme: ThemeTokens): string => css`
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
    color: #999999;
    cursor: not-allowed;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createInputStyles instead */
export const Input = 'legacy-input-style';

/** @deprecated Use createTextAreaStyles instead */
export const TextArea = 'legacy-textarea-style';

const styles = () => ({
  input: '',
  textarea: '',
});

export default styles;