/**
 * InputStyled Component Styles
 * 
 * Emotion CSS styles for InputStyled component with enhanced styling.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';
import { ComponentSize } from '../../../types';

/**
 * Create input styled container styles using theme tokens
 */
export const createInputStyledContainerStyles = (theme: ThemeTokens, variant?: 'default' | 'outlined' | 'filled', size?: ComponentSize, error?: boolean) => css`
  position: relative;
  display: flex;
  align-items: center;
  
  .input-field {
    width: 100%;
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
    font-weight: ${theme.typography.fontWeight.normal};
    color: ${theme.colors.text.primary};
    background: ${theme.colors.background.primary};
    border: ${theme.border.xs} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    outline: none;
    
    /* Size variants using theme spacing tokens */
    ${(() => {
    const currentSize = size || 'md';
    const paddingMap = {
      xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
      sm: `${theme.spacing.sm} ${theme.spacing.md}`,
      md: `${theme.spacing.md} ${theme.spacing.lg}`,
      lg: `${theme.spacing.lg} ${theme.spacing.xl}`,
      xl: `${theme.spacing.xl} ${theme.spacing.xl}`
    };
    return css`padding: ${paddingMap[currentSize]};`;
  })()}
    
    /* Font size using theme typography tokens */
    ${(() => {
    const currentSize = size || 'md';
    const fontSizeMap = {
      xs: theme.typography.fontSize.xs,
      sm: theme.typography.fontSize.sm,
      md: theme.typography.fontSize.base,
      lg: theme.typography.fontSize.lg,
      xl: theme.typography.fontSize.xl
    };
    return css`font-size: ${fontSizeMap[currentSize]};`;
  })()}
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
    
    &:focus {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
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
    
    /* Error state using theme semantic tokens */
    ${error && css`
      border-color: ${theme.colors.semantic.error};
      
      &:focus {
        border-color: ${theme.colors.semantic.error};
        box-shadow: 0 0 0 3px ${theme.colors.semantic.error};
      }
    `}
    
    /* Variant styles */
    ${variant === 'outlined' && css`
      background: transparent;
      border-width: ${theme.border.sm};
    `}
    
    ${variant === 'filled' && css`
      background: ${theme.colors.background.tertiary};
      border: none;
      
      &:focus {
        background: ${theme.colors.background.primary};
        border: ${theme.border.xs} solid ${theme.colors.brand[500]};
      }
    `}
  }
  
  /* Responsive design using theme breakpoints */
  @media (max-width: ${theme.breakpoints.sm}) {
    ${(() => {
    const currentSize = size || 'md';
    const paddingMap = {
      xs: `${theme.spacing.xs} ${theme.spacing.xs}`,
      sm: `${theme.spacing.xs} ${theme.spacing.sm}`,
      md: `${theme.spacing.xs} ${theme.spacing.md}`,
      lg: `${theme.spacing.xs} ${theme.spacing.lg}`,
      xl: `${theme.spacing.xs} ${theme.spacing.lg}`
    };
    return css`padding: ${paddingMap[currentSize]};`;
  })()}
        
    font-size: ${theme.typography.fontSize.sm};
  }
  }
`;
