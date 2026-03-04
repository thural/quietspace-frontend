/**
 * Switch Component Styles
 * 
 * Emotion CSS styles for Switch component with toggle functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create switch container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'sm' | 'md' | 'lg'} size - Switch size variant
 * @returns {string} CSS string for styling
 */
export const createSwitchContainerStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg' = 'md'): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  
  .switch-label {
    font-family: ${theme.typography.fontFamily.sans.join(',')};
    font-size: ${size === 'sm' ? theme.typography.fontSize.sm : size === 'lg' ? theme.typography.fontSize.lg : theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    user-select: none;
  }
  
  .switch-input {
    position: relative;
    display: inline-block;
    width: ${size === 'sm' ? '2rem' : size === 'lg' ? '3rem' : '2.5rem'};
    height: ${size === 'sm' ? '1rem' : size === 'lg' ? '1.5rem' : '1.25rem'};
    
    input[type="checkbox"] {
      opacity: 0;
      width: 0;
      height: 0;
    }
    
    .switch-slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: ${theme.colors.border.medium};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      border-radius: ${size === 'sm' ? theme.radius.sm : size === 'lg' ? theme.radius.lg : theme.radius.md};
      
      &:before {
        position: absolute;
        content: "";
        height: ${size === 'sm' ? '0.75rem' : size === 'lg' ? '1.125rem' : '0.9375rem'};
        width: ${size === 'sm' ? '0.75rem' : size === 'lg' ? '1.125rem' : '0.9375rem'};
        left: ${size === 'sm' ? '0.125rem' : size === 'lg' ? '0.1875rem' : '0.15625rem'};
        bottom: ${size === 'sm' ? '0.125rem' : size === 'lg' ? '0.1875rem' : '0.15625rem'};
        background-color: ${theme.colors.text.inverse};
        transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        border-radius: 50%;
      }
    }
    
    input:checked + .switch-slider {
      background-color: ${theme.colors.brand[500]};
      
      &:before {
        transform: translateX(${size === 'sm' ? '1rem' : size === 'lg' ? '1.5rem' : '1.25rem'});
      }
    }
    
    input:focus + .switch-slider {
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
    }
  }
`;

/**
 * @deprecated Use createSwitchContainerStyles instead
 */
export const createSwitchContainerStyles_legacy = createSwitchContainerStyles;
