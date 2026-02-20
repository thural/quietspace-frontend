/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates CheckBox wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCheckBoxWrapperStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  margin: ${theme.spacing.xs} 0;
  position: relative;
`;

/**
 * @deprecated Use createCheckBoxWrapperStyles instead
 */
export const CheckBoxWrapper = createCheckBoxWrapperStyles;

/**
 * CheckBox size variants
 */
type CheckBoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Creates CheckBox input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {CheckBoxSize} size - CheckBox size variant
 * @param {boolean} error - Whether the CheckBox is in error state
 * @returns {string} CSS string for styling
 */
export const createCheckBoxInputStyles = (
  theme: ThemeTokens,
  size: CheckBoxSize = 'md',
  error: boolean = false
): string => css`
  appearance: none;
  background: ${theme.colors.background.primary};
  border: ${theme.border.sm} solid ${error ? theme.colors.semantic.error : theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  outline: none;
  cursor: pointer;
  margin-right: ${theme.spacing.sm};
  position: relative;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  /* Size variants */
  ${(() => {
    switch (size) {
      case 'xs':
        return css`
          width: 12px;
          height: 12px;
        `;
      case 'sm':
        return css`
          width: 16px;
          height: 16px;
        `;
      case 'md':
        return css`
          width: 20px;
          height: 20px;
        `;
      case 'lg':
        return css`
          width: 24px;
          height: 24px;
        `;
      case 'xl':
        return css`
          width: 28px;
          height: 28px;
        `;
      default:
        return css`
          width: 20px;
          height: 20px;
        `;
    }
  })()};
  
  &:hover {
    border-color: ${error ? theme.colors.semantic.error : theme.colors.border.dark};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  &:checked {
    background: ${theme.colors.brand[500]};
    border-color: ${theme.colors.brand[500]};
  }
  
  &:checked::after {
    content: '✓';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: ${theme.colors.text.inverse};
    font-size: ${(() => {
    switch (size) {
      case 'xs':
        return '8px';
      case 'sm':
        return '10px';
      case 'md':
        return '12px';
      case 'lg':
        return '14px';
      case 'xl':
        return '16px';
      default:
        return '12px';
    }
  })()};
    font-weight: bold;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${theme.colors.background.tertiary};
  }
  
  &:disabled:checked {
    background: ${theme.colors.text.tertiary};
    border-color: ${theme.colors.text.tertiary};
  }
`;

/**
 * @deprecated Use createCheckBoxInputStyles instead
 */
export const CheckBoxInput = createCheckBoxInputStyles;
