/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * TextInputStyled variants
 */
type TextInputVariant = 'default' | 'filled' | 'outlined' | 'underlined';

type TextInputSize = 'sm' | 'md' | 'lg';

/**
 * Creates TextInputStyled input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TextInputVariant} variant - Input variant style
 * @param {TextInputSize} size - Input size variant
 * @param {boolean} error - Whether the input is in error state
 * @param {boolean} disabled - Whether the input is disabled
 * @returns {string} CSS string for styling
 */
export const createTextInputStyles = (
  theme: ThemeTokens,
  variant: TextInputVariant = 'default',
  size: TextInputSize = 'md',
  error: boolean = false,
  disabled: boolean = false
): string => css`
  width: 100%;
  padding: ${(() => {
    switch (size) {
      case 'sm':
        return `${theme.spacing.sm} ${theme.spacing.md}`;
      case 'md':
        return `${theme.spacing.md} ${theme.spacing.lg}`;
      case 'lg':
        return `${theme.spacing.lg} ${theme.spacing.xl}`;
      default:
        return `${theme.spacing.md} ${theme.spacing.lg}`;
    }
  })()};
  font-size: ${(() => {
    switch (size) {
      case 'sm':
        return theme.typography.fontSize.sm;
      case 'md':
        return theme.typography.fontSize.base;
      case 'lg':
        return theme.typography.fontSize.lg;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
  font-family: ${theme.typography.fontFamily.sans.join(',')};
  color: ${disabled ? theme.colors.text.tertiary : theme.colors.text.primary};
  background: ${(() => {
    if (disabled) return theme.colors.background.tertiary;
    if (variant === 'filled') return theme.colors.background.secondary;
    return theme.colors.background.primary;
  })()};
  border: ${(() => {
    if (variant === 'underlined') {
      return `none`;
    }
    const borderWidth = variant === 'filled' ? '0px' : '1px';
    const borderColor = error
      ? theme.colors.semantic.error
      : disabled
        ? theme.colors.border.light
        : theme.colors.border.medium;
    return `${borderWidth} solid ${borderColor}`;
  })()};
  border-radius: ${(() => {
    if (variant === 'underlined') return '0';
    return theme.radius.md;
  })()};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  outline: none;
  
  /* Underlined variant bottom border */
  ${variant === 'underlined' ? css`
    border-bottom: 2px solid ${error ? theme.colors.semantic.error : theme.colors.border.medium};
  ` : ''}
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
    opacity: 0.7;
  }
  
  &:focus {
    ${(() => {
    if (variant === 'underlined') {
      return css`
          border-bottom-color: ${theme.colors.brand[500]};
        `;
    }
    return css`
        border-color: ${error ? theme.colors.semantic.error : theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
      `;
  })()};
  }
  
  &:hover:not(:focus):not(:disabled) {
    ${(() => {
    if (variant === 'underlined') {
      return css`
          border-bottom-color: ${error ? theme.colors.semantic.error : theme.colors.border.dark};
        `;
    }
    return css`
        border-color: ${error ? theme.colors.semantic.error : theme.colors.border.dark};
      `;
  })()};
  }
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${(() => {
    switch (size) {
      case 'sm':
        return `${theme.spacing.xs} ${theme.spacing.sm}`;
      case 'md':
        return `${theme.spacing.sm} ${theme.spacing.md}`;
      case 'lg':
        return `${theme.spacing.md} ${theme.spacing.lg}`;
      default:
        return `${theme.spacing.sm} ${theme.spacing.md}`;
    }
  })()};
    font-size: ${(() => {
    switch (size) {
      case 'sm':
        return theme.typography.fontSize.xs;
      case 'md':
        return theme.typography.fontSize.sm;
      case 'lg':
        return theme.typography.fontSize.base;
      default:
        return theme.typography.fontSize.sm;
    }
  })()};
  }
`;

/**
 * @deprecated Use createTextInputStyles instead
 */
export const TextInputStyles = createTextInputStyles;
