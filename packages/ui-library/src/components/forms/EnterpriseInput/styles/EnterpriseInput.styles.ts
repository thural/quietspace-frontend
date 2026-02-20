/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates input container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  display: flex;
  flex-direction: column;
`;

/**
 * Creates input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'default' | 'outlined' | 'filled'} variant - Input variant
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} size - Input size
 * @param {'default' | 'error' | 'success' | 'warning'} state - Input state
 * @param {boolean} hasError - Error state flag
 * @returns {string} CSS string for styling
 */
export const createInputStyles = (
  theme: ThemeTokens,
  variant: 'default' | 'outlined' | 'filled' = 'default',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  state: 'default' | 'error' | 'success' | 'warning' = 'default',
  hasError: boolean = false
): string => css`
  ${(() => {
    switch (size) {
      case 'xs':
        return css`padding: 4px 8px; font-size: 12px;`;
      case 'sm':
        return css`padding: 6px 12px; font-size: 14px;`;
      case 'lg':
        return css`padding: 10px 20px; font-size: 18px;`;
      case 'xl':
        return css`padding: 12px 24px; font-size: 20px;`;
      default:
        return css`padding: 8px 16px; font-size: 16px;`;
    }
  })()};
  
  border-radius: ${theme.radius.md};
  border: 1px solid ${(() => {
    if (hasError) return theme.colors.semantic.error;
    if (state === 'success') return theme.colors.semantic.success;
    if (state === 'warning') return theme.colors.semantic.warning;
    return theme.colors.border.medium;
  })()};
  
  ${(() => {
    switch (variant) {
      case 'outlined':
        return css`
          background: transparent;
          color: ${theme.colors.text.primary};
        `;
      case 'filled':
        return css`
          background: ${theme.colors.background.secondary};
          border-color: transparent;
          color: ${theme.colors.text.primary};
        `;
      default:
        return css`
          background: ${theme.colors.background.primary};
          color: ${theme.colors.text.primary};
        `;
    }
  })()};
  
  outline: none;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px ${theme.colors.brand[100]};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * Creates helper text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'default' | 'error' | 'success' | 'warning'} state - Helper text state
 * @returns {string} CSS string for styling
 */
export const createHelperTextStyles = (theme: ThemeTokens, state: 'default' | 'error' | 'success' | 'warning' = 'default'): string => css`
  font-size: ${theme.typography.fontSize.xs};
  margin-top: ${theme.spacing.xs};
  
  ${(() => {
    switch (state) {
      case 'error':
        return css`color: ${theme.colors.semantic.error};`;
      case 'success':
        return css`color: ${theme.colors.semantic.success};`;
      case 'warning':
        return css`color: ${theme.colors.semantic.warning};`;
      default:
        return css`color: ${theme.colors.text.secondary};`;
    }
  })()};
`;

/**
 * Creates icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'left' | 'right'} position - Icon position
 * @returns {string} CSS string for styling
 */
export const createIconStyles = (theme: ThemeTokens, position: 'left' | 'right' = 'left'): string => css`
  position: absolute;
  ${position === 'left' ? css`left: 12px;` : css`right: 12px;`}
  top: 50%;
  transform: translateY(-50%);
  color: ${theme.colors.text.tertiary};
  pointer-events: none;
`;

/**
 * @deprecated Use createInputContainerStyles instead
 */
export const inputContainerStyles = createInputContainerStyles;

/**
 * @deprecated Use createInputStyles instead
 */
export const inputStyles = createInputStyles;

/**
 * @deprecated Use createHelperTextStyles instead
 */
export const helperTextStyles = createHelperTextStyles;

/**
 * @deprecated Use createIconStyles instead
 */
export const iconStyles = createIconStyles;

/**
 * @deprecated Use createInputContainerStyles instead
 */
export const InputContainer = createInputContainerStyles;

/**
 * @deprecated Use createInputStyles instead
 */
export const InputStyles = createInputStyles;

/**
 * @deprecated Use createHelperTextStyles instead
 */
export const HelperTextStyles = createHelperTextStyles;

/**
 * @deprecated Use createIconStyles instead
 */
export const IconStyles = createIconStyles;
