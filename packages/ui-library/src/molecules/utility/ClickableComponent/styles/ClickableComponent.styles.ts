/**
 * ClickableComponent Styles
 * 
 * Enterprise Emotion CSS styles for the ClickableComponent
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for clickable container
 * 
 * @param theme - Enhanced theme object
 * @param variant - Visual variant of the component
 * @param disabled - Whether the component is disabled
 * @returns CSS object for styled component
 */
export const clickableContainerStyles = (
  theme: ThemeTokens,
  variant?: 'default' | 'primary' | 'secondary',
  disabled?: boolean
) => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  user-select: none;
  
  ${variant === 'primary' ? css`
    background: ${disabled ? theme.colors.border.light : theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    border: 1px solid ${theme.colors.brand[500]};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
    }
  ` : variant === 'secondary' ? css`
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border: 1px solid ${theme.colors.border.medium};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.border.dark};
    }
  ` : css`
    background: transparent;
    color: ${theme.colors.text.primary};
    border: 1px solid transparent;
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.secondary};
    }
  `}
  
  &:active {
    transform: scale(0.98);
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
  }
`;
