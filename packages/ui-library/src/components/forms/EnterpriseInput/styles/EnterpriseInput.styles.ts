/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const inputContainerStyles = (theme: ThemeTokens) => css`
  position: relative;
  display: flex;
  flex-direction: column;
`;

export const inputStyles = (
  theme: ThemeTokens,
  variant: 'default' | 'outlined' | 'filled' = 'default',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md',
  state: 'default' | 'error' | 'success' | 'warning' = 'default',
  hasError: boolean = false
) => css`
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

export const helperTextStyles = (theme: ThemeTokens, state: 'default' | 'error' | 'success' | 'warning' = 'default') => css`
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

export const iconStyles = (theme: ThemeTokens, position: 'left' | 'right' = 'left') => css`
position: absolute;
  ${position === 'left' ? css`left: 12px;` : css`right: 12px;`}
top: 50 %;
transform: translateY(-50 %);
color: ${theme.colors.text.tertiary};
pointer - events: none;
`;

export const InputContainer = inputContainerStyles;
export const InputStyles = inputStyles;
export const HelperTextStyles = helperTextStyles;
export const IconStyles = iconStyles;
