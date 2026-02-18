/**
 * TextAreaStyled Component Styles
 * 
 * Emotion CSS styles for the TextAreaStyled component.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create text area container styles using theme tokens
 */
export const createTextAreaContainerStyles = (theme: ThemeTokens, error?: boolean) => css`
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
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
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
      border-color: ${theme.colors.semantic.error};
      box-shadow: 0 0 0 3px ${theme.colors.semantic.error}20;
      
      &:focus {
        border-color: ${theme.colors.semantic.error};
        box-shadow: 0 0 0 3px ${theme.colors.semantic.error}30;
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
