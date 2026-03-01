/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates TextAreaStyled wrapper styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Text area variant style
 * @param {string} size - Text area size variant
 * @param {boolean} disabled - Whether the text area is disabled
 * @param {boolean} error - Whether the text area is in error state
 * @returns {string} CSS string for styling
 */
export const createTextAreaStyles = (
  theme: ThemeTokens,
  variant: string = 'default',
  size: string = 'md',
  disabled: boolean = false,
  error: boolean = false
): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: 100%;
  position: relative;
  opacity: ${disabled ? 0.6 : 1};
  pointer-events: ${disabled ? 'none' : 'auto'};
  
  /* Size-based adjustments */
  ${(() => {
    switch (size) {
      case 'sm':
        return css`
          font-size: ${theme.typography.fontSize.sm};
          padding: ${theme.spacing.sm};
        `;
      case 'lg':
        return css`
          font-size: ${theme.typography.fontSize.lg};
          padding: ${theme.spacing.lg};
        `;
      case 'xl':
        return css`
          font-size: ${theme.typography.fontSize.xl};
          padding: ${theme.spacing.xl};
        `;
      default:
        return css`
          font-size: ${theme.typography.fontSize.base};
          padding: ${theme.spacing.md};
        `;
    }
  })()};
  
  /* Variant-based styling */
  ${(() => {
    switch (variant) {
      case 'outlined':
        return css`
          border: 2px solid ${error ? theme.colors.semantic.error : theme.colors.neutral[300]};
          border-radius: ${theme.radius.md};
          background: transparent;
        `;
      case 'filled':
        return css`
          border: none;
          border-radius: ${theme.radius.md};
          background: ${error ? theme.colors.semantic.error : theme.colors.neutral[100]};
        `;
      case 'underlined':
        return css`
          border: none;
          border-bottom: 2px solid ${error ? theme.colors.semantic.error : theme.colors.neutral[300]};
          border-radius: 0;
          background: transparent;
        `;
      default:
        return css`
          border: 1px solid ${error ? theme.colors.semantic.error : theme.colors.neutral[300]};
          border-radius: ${theme.radius.md};
          background: ${theme.colors.background.primary};
        `;
    }
  })()};
  
  /* Focus state */
  &:focus-within {
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  /* Disabled state */
  ${disabled ? css`
    cursor: not-allowed;
    background-color: ${theme.colors.neutral[100]};
    border-color: ${theme.colors.neutral[200]};
  ` : ''}
  
  /* Error state */
  ${error ? css`
    border-color: ${theme.colors.semantic.error};
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  ` : ''}
`;

/**
 * Creates helper text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} error - Whether to show error styling
 * @returns {string} CSS string for helper text styling
 */
export const createHelperStyles = (theme: ThemeTokens, error: boolean = false): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${error ? theme.colors.semantic.error : theme.colors.text.tertiary};
  margin-top: ${theme.spacing.xs};
  line-height: 1.4;
  
  ${error ? css`
    font-weight: ${theme.typography.fontWeight.medium};
  ` : ''}
`;

/**
 * Creates responsive styles for TextAreaStyled
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  /* Mobile responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.xs};
    
    .textarea-field {
      min-height: 80px;
      font-size: ${theme.typography.fontSize.sm};
    }
  }
  
  /* Tablet responsive design */
  @media (min-width: ${theme.breakpoints.md}) and (max-width: ${theme.breakpoints.lg}) {
    .textarea-field {
      max-height: 300px;
    }
  }
  
  /* Desktop responsive design */
  @media (min-width: ${theme.breakpoints.xl}) {
    .textarea-field {
      max-height: 400px;
    }
  }
`;

/**
 * @deprecated Use createTextAreaStyles instead
 */
export const createTextAreaContainerStyles = createTextAreaStyles;
