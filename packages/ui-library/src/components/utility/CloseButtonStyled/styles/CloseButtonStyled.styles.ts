/** @jsxImportSource @emotion/css */

/**
 * CloseButtonStyled Styles
 * 
 * Enterprise Emotion CSS styles for the CloseButtonStyled component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for close button
 * 
 * @param theme - Enhanced theme object
 * @param variant - Visual variant of the component
 * @param disabled - Whether the component is disabled
 * @returns CSS object for styled component
 */
export const getCloseButtonStyles = (theme: ThemeTokens, variant?: string, disabled?: boolean) => css`
  display: none;
  position: fixed;
  top: ${theme.spacing.xs};
  right: ${theme.spacing.sm};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  font-size: ${theme.typography.fontSize.xl};
  background: none;
  border: none;
  color: ${theme.colors.text.primary};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.md};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  z-index: 1000;
  
  ${variant === 'primary' ? css`
    color: ${theme.colors.brand[500]};
    
    &:hover {
      background: ${theme.colors.brand[100]};
      color: ${theme.colors.brand[600]};
    }
  ` : variant === 'danger' ? css`
    color: ${theme.colors.brand[500]};
    
    &:hover {
      background: ${theme.colors.brand[100]};
      color: ${theme.colors.brand[600]};
    }
  ` : css`
    &:hover {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.secondary};
    }
  `}
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  // Responsive design - show on mobile
  @media (max-width: 768px) {
    display: block;
  }
`;
