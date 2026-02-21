/** @jsxImportSource @emotion/css */

/**
 * TextAreaStyled Component Styles
 * 
 * Emotion CSS styles for TextAreaStyled component.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates text area container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} error - Error state flag
 * @returns {string} CSS string for styling
 */
export const createTextAreaContainerStyles = (theme: ThemeTokens, error?: boolean): string => css`
  position: relative;
  width: 100%;
  
  .textarea-field {
    width: 100%;
    resize: none;
    outline: none;
    box-sizing: border-box;
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.base};
    font-family: ${theme.typography.fontFamily.sans.join(',')};
    font-weight: ${theme.typography.fontWeight.normal};
    color: ${theme.colors.text.primary};
    background: ${theme.colors.background.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
    
    &:focus {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
      outline: none;
    }
    
    &:hover:not(:focus):not(:disabled) {
      border-color: ${theme.colors.border.dark};
    }
    
    &:disabled {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.tertiary};
      cursor: not-allowed;
      opacity: 0.6;
    }
    
    ${error && css`
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
      
      &:focus {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
      }
    `}
  }
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    .textarea-field {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
    }
  }
`;

/**
 * @deprecated Use createTextAreaContainerStyles instead
 */
export const createTextAreaContainerStyles_legacy = createTextAreaContainerStyles;
