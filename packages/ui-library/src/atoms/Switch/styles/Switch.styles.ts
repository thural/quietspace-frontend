/**
 * Switch Component Styles
 * 
 * Enterprise-grade CSS-in-JS styles for the Switch component with toggle functionality.
 * Refactored to use @emotion/css with clean theme access and semantic colors.
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Size variants for the switch component
 */
type SwitchSize = 'sm' | 'md' | 'lg';

/**
 * Creates switch container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {SwitchSize} size - Size variant for the switch (default: 'md')
 * @returns {string} CSS string for switch container styling
 */
export const createSwitchContainerStyles = (theme: ThemeTokens, size: SwitchSize = 'md'): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  
  .switch-label {
    font-family: ${theme.typography.fontFamily.sans.join(', ')};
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
      transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      border-radius: ${size === 'sm' ? theme.radius.sm : size === 'lg' ? theme.radius.lg : theme.radius.md};
      
      &:before {
        position: absolute;
        content: "";
        height: ${size === 'sm' ? '0.75rem' : size === 'lg' ? '1.125rem' : '0.9375rem'};
        width: ${size === 'sm' ? '0.75rem' : size === 'lg' ? '1.125rem' : '0.9375rem'};
        left: ${size === 'sm' ? '0.125rem' : size === 'lg' ? '0.1875rem' : '0.15625rem'};
        bottom: ${size === 'sm' ? '0.125rem' : size === 'lg' ? '0.1875rem' : '0.15625rem'};
        background-color: ${theme.colors.text.inverse};
        transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        border-radius: 50%;
      }
    }
    
    input:checked + .switch-slider {
      background-color: ${theme.colors.semantic.success};
      
      &:before {
        transform: translateX(${size === 'sm' ? '1rem' : size === 'lg' ? '1.5rem' : '1.25rem'});
      }
    }
    
    input:focus + .switch-slider {
      box-shadow: 0 0 0 3px ${theme.colors.semantic.success}33;
    }
  }
`;

/**
 * Creates switch track styles for different states
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isChecked - Whether the switch is checked
 * @param {boolean} isDisabled - Whether the switch is disabled
 * @returns {string} CSS string for switch track styling
 */
export const createSwitchTrackStyles = (
  theme: ThemeTokens,
  isChecked: boolean = false,
  isDisabled: boolean = false
): string => css`
  background-color: ${isDisabled
    ? theme.colors.border.light
    : isChecked
      ? theme.colors.semantic.success
      : theme.colors.border.medium
  };
  opacity: ${isDisabled ? 0.6 : 1};
  cursor: ${isDisabled ? 'not-allowed' : 'pointer'};
`;

/**
 * Creates switch thumb styles for animation
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {SwitchSize} size - Size variant for the switch
 * @param {boolean} isChecked - Whether the switch is checked
 * @returns {string} CSS string for switch thumb styling
 */
export const createSwitchThumbStyles = (
  theme: ThemeTokens,
  size: SwitchSize = 'md',
  isChecked: boolean = false
): string => css`
  transform: translateX(${isChecked
    ? (size === 'sm' ? '1rem' : size === 'lg' ? '1.5rem' : '1.25rem')
    : '0'
  });
  background-color: ${theme.colors.text.inverse};
`;

// Legacy exports for backward compatibility
/**
 * @deprecated Use createSwitchContainerStyles instead
 */
export const createStyles = createSwitchContainerStyles;
