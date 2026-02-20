/**
 * SwitchStyled Component Styles
 * 
 * Emotion CSS styles for SwitchStyled component.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates switch styled container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'md' | 'sm' | 'lg'} size - Switch size variant
 * @param {boolean} disabled - Disabled state flag
 * @returns {string} CSS string for styling
 */
export const createSwitchStyledContainerStyles = (theme: ThemeTokens, size?: 'md' | 'sm' | 'lg', disabled?: boolean): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  opacity: ${disabled ? 0.6 : 1};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  
  .switch-label {
    font-family: ${theme.typography.fontFamily.sans.join(',')};
    font-size: ${size === 'sm' ? theme.typography.fontSize.sm : size === 'lg' ? theme.typography.fontSize.lg : theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${disabled ? theme.colors.text.tertiary : theme.colors.text.primary};
    user-select: none;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }
  
  .switch-input {
    position: relative;
    display: inline-block;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    
    input[type="checkbox"] {
      opacity: 0;
      width: 0;
      height: 0;
    }
    
    .switch-slider {
      position: relative;
      display: inline-block;
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      background: ${disabled ? theme.colors.border.light : theme.colors.border.medium};
      border-radius: ${size === 'sm' ? theme.radius.sm : size === 'lg' ? theme.radius.lg : theme.radius.md};
      transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:before {
        position: absolute;
        content: "";
        height: ${size === 'sm' ? '12px' : size === 'lg' ? '24px' : '18px'};
        width: ${size === 'sm' ? '12px' : size === 'lg' ? '24px' : '18px'};
        left: ${size === 'sm' ? theme.spacing.xs : size === 'lg' ? theme.spacing.xs : theme.spacing.xs};
        bottom: ${size === 'sm' ? theme.spacing.xs : size === 'lg' ? theme.spacing.xs : theme.spacing.xs};
        background-color: ${theme.colors.text.inverse};
        border-radius: 50%;
        transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      }
    }
    
    input:checked + .switch-slider {
      background-color: ${disabled ? theme.colors.border.light : theme.colors.brand[500]};
      
      &:before {
        transform: translateX(${size === 'sm' ? '16px' : size === 'lg' ? '32px' : '24px'});
      }
    }
    
    input:focus + .switch-slider {
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
    }
    
    input:disabled + .switch-slider {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
`;

/**
 * @deprecated Use createSwitchStyledContainerStyles instead
 */
export const createSwitchStyledContainerStyles_legacy = createSwitchStyledContainerStyles;
