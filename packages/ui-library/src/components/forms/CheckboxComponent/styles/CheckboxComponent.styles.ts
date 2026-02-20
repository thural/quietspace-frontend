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
  margin: ${theme.spacing.xs} 0;
`;

/**
 * Creates checkbox input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'default' | 'primary' | 'secondary'} variant - Checkbox variant
 * @returns {string} CSS string for styling
 */
export const createCheckboxInputStyles = (theme: ThemeTokens, variant?: 'default' | 'primary' | 'secondary'): string => css`
  width: ${theme.spacing.xl};
  height: ${theme.spacing.xl};
  appearance: none;
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.full};
  outline: none;
  cursor: pointer;
  margin-right: ${theme.spacing.sm};
  position: relative;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    border-color: ${theme.colors.border.dark};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  &:checked {
    background: ${(() => {
    switch (variant) {
      case 'primary':
        return theme.colors.brand[500];
      case 'secondary':
        return theme.colors.background.secondary;
      default:
        return theme.colors.brand[500];
    }
  })()};
    border-color: ${(() => {
    switch (variant) {
      case 'primary':
        return theme.colors.brand[500];
      case 'secondary':
        return theme.colors.border.medium;
      default:
        return theme.colors.brand[500];
    }
  })()};
  }
  
  &:checked::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: ${theme.spacing.sm};
    height: ${theme.spacing.sm};
    background: ${theme.colors.text.inverse};
    border-radius: 50%;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * Creates checkbox label styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCheckboxLabelStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.primary};
  cursor: pointer;
  user-select: none;
  
  &:hover {
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * @deprecated Use createCheckboxWrapperStyles instead
 */
export const CheckboxWrapper = createCheckboxWrapperStyles;

/**
 * @deprecated Use createCheckboxInputStyles instead
 */
export const CheckboxInput = createCheckboxInputStyles;

/**
 * @deprecated Use createCheckboxLabelStyles instead
 */
export const CheckboxLabel = createCheckboxLabelStyles;
