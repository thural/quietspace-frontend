/**
 * TextAreaStyled Component Styles
 * 
 * Emotion CSS styles for the TextAreaStyled component.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * TextAreaStyled variants
 */
type TextAreaVariant = 'default' | 'filled' | 'outlined' | 'underlined';

type TextAreaSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Creates text area container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {TextAreaVariant} variant - Text area variant style
 * @param {TextAreaSize} size - Text area size variant
 * @param {boolean} error - Whether the text area is in error state
 * @param {boolean} disabled - Whether the text area is disabled
 * @param {number} minHeight - Minimum height for the text area
 * @param {boolean} autoResize - Whether the text area should auto-resize
 * @returns {string} CSS string for styling
 */
export const createTextAreaContainerStyles = (
  theme: ThemeTokens,
  variant: TextAreaVariant = 'default',
  size: TextAreaSize = 'md',
  error: boolean = false,
  disabled: boolean = false,
  minHeight: number = 120,
  autoResize: boolean = false
): string => css`
  position: relative;
  width: 100%;
  
  .textarea-field {
    width: 100%;
    resize: ${autoResize ? 'both' : 'none'};
    outline: none;
    box-sizing: border-box;
    border-radius: ${(() => {
    if (variant === 'underlined') return '0';
    return theme.radius.md;
  })()};
    padding: ${(() => {
    switch (size) {
      case 'sm':
        return `${theme.spacing.sm} ${theme.spacing.md}`;
      case 'md':
        return `${theme.spacing.md} ${theme.spacing.lg}`;
      case 'lg':
        return `${theme.spacing.lg} ${theme.spacing.xl}`;
      case 'xl':
        return `${theme.spacing.xl} ${theme.spacing.xxl}`;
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
      case 'xl':
        return theme.typography.fontSize.xl;
      default:
        return theme.typography.fontSize.base;
    }
  })()};
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-weight: ${theme.typography.fontWeight.normal};
    line-height: ${(() => {
    switch (size) {
      case 'sm':
        return '1.4';
      case 'md':
        return '1.5';
      case 'lg':
        return '1.6';
      case 'xl':
        return '1.7';
      default:
        return '1.5';
    }
  })()};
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
    const borderWidth = variant === 'filled' ? '0px' : theme.border.sm;
    const borderColor = error
      ? theme.colors.semantic.error
      : disabled
        ? theme.colors.border.light
        : theme.colors.border.medium;
    return `${borderWidth} solid ${borderColor}`;
  })()};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    min-height: ${minHeight}px;
    
    /* Underlined variant bottom border */
    ${variant === 'underlined' ? css`
      border-bottom: 2px solid ${error ? theme.colors.semantic.error : theme.colors.border.medium};
      border-radius: 0;
      padding-left: 0;
      padding-right: 0;
    ` : ''}
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
      opacity: 0.7;
    }
    
    &:focus {
      ${(() => {
    if (variant === 'underlined') {
      return css`
            border-bottom-color: ${error ? theme.colors.semantic.error : theme.colors.brand[500]};
          `;
    }
    return css`
          border-color: ${error ? theme.colors.semantic.error : theme.colors.brand[500]};
          box-shadow: 0 0 0 3px ${error ? theme.colors.semantic.error + '20' : theme.colors.brand[200]};
        `;
  })()};
      outline: none;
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
      
      ${variant === 'underlined' ? css`
        border-bottom-color: ${theme.colors.border.light};
      ` : ''}
    }
    
    ${error && css`
      ${variant !== 'underlined' ? css`
        border-color: ${theme.colors.semantic.error};
        box-shadow: 0 0 0 3px ${theme.colors.semantic.error}20;
      ` : css`
        border-bottom-color: ${theme.colors.semantic.error};
      `}
      
      &:focus {
        ${variant === 'underlined' ? css`
          border-bottom-color: ${theme.colors.semantic.error};
        ` : css`
          border-color: ${theme.colors.semantic.error};
          box-shadow: 0 0 0 3px ${theme.colors.semantic.error}30;
        `}
      }
    `}
  }
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    .textarea-field {
      padding: ${(() => {
    switch (size) {
      case 'sm':
        return `${theme.spacing.xs} ${theme.spacing.sm}`;
      case 'md':
        return `${theme.spacing.sm} ${theme.spacing.md}`;
      case 'lg':
        return `${theme.spacing.md} ${theme.spacing.lg}`;
      case 'xl':
        return `${theme.spacing.lg} ${theme.spacing.xl}`;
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
      case 'xl':
        return theme.typography.fontSize.lg;
      default:
        return theme.typography.fontSize.sm;
    }
  })()};
      min-height: ${Math.max(minHeight * 0.8, 80)}px;
    }
  }
  
  /* Auto resize functionality */
  ${autoResize ? css`
    .textarea-field {
      overflow: hidden;
      
      &:focus {
        overflow-y: auto;
      }
    }
  ` : ''}
`;

/**
 * Creates text area character count styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} error - Whether the character count is in error state
 * @param {TextAreaSize} size - Text area size variant
 * @returns {string} CSS string for styling
 */
export const createTextAreaCharCountStyles = (
  theme: ThemeTokens,
  error: boolean = false,
  size: TextAreaSize = 'md'
): string => css`
  position: absolute;
  bottom: ${(() => {
    switch (size) {
      case 'sm':
        return theme.spacing.xs;
      case 'md':
        return theme.spacing.sm;
      case 'lg':
        return theme.spacing.md;
      case 'xl':
        return theme.spacing.lg;
      default:
        return theme.spacing.sm;
    }
  })()};
  right: ${(() => {
    switch (size) {
      case 'sm':
        return theme.spacing.sm;
      case 'md':
        return theme.spacing.md;
      case 'lg':
        return theme.spacing.lg;
      case 'xl':
        return theme.spacing.xl;
      default:
        return theme.spacing.md;
    }
  })()};
  font-size: ${(() => {
    switch (size) {
      case 'sm':
        return theme.typography.fontSize.xs;
      case 'md':
        return theme.typography.fontSize.sm;
      case 'lg':
        return theme.typography.fontSize.sm;
      case 'xl':
        return theme.typography.fontSize.base;
      default:
        return theme.typography.fontSize.sm;
    }
  })()};
  color: ${error ? theme.colors.semantic.error : theme.colors.text.tertiary};
  font-weight: ${theme.typography.fontWeight.normal};
  background: ${theme.colors.background.primary};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  pointer-events: none;
  z-index: 1;
  
  ${error ? css`
    font-weight: ${theme.typography.fontWeight.medium};
  ` : ''}
`;
