/**
 * PinInput Component Styles
 * 
 * Emotion CSS styles for PinInput component with PIN code functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Create pin input container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'sm' | 'md' | 'lg'} size - Container size variant
 * @returns {string} CSS string for styling
 */
export const createPinInputContainerStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg'): string => css`
  display: flex;
  gap: ${size === 'sm' ? theme.spacing.sm : size === 'lg' ? theme.spacing.lg : theme.spacing.md};
`;

/**
 * Create pin input field styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'sm' | 'md' | 'lg'} size - Field size variant
 * @returns {string} CSS string for styling
 */
export const createPinInputFieldStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg'): string => {
  const sizeStyles = {
    sm: { width: '2.5rem', height: '2.5rem', fontSize: theme.typography.fontSize.base },
    lg: { width: '3.5rem', height: '3.5rem', fontSize: theme.typography.fontSize.xl },
    md: { width: '3rem', height: '3rem', fontSize: theme.typography.fontSize.lg }
  };
  
  const currentSize = sizeStyles[size] || sizeStyles.md;
  
  return css`
    width: ${currentSize.width};
    height: ${currentSize.height};
    font-size: ${currentSize.fontSize};
    text-align: center;
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    border-radius: ${theme.radius.md};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    outline: none;
    
    &:focus {
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
    }
    
    &:disabled {
      background: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.tertiary};
      cursor: not-allowed;
    }
  `;
};

/**
 * @deprecated Use createPinInputContainerStyles instead
 */
export const createPinInputContainerStyles_legacy = createPinInputContainerStyles;

/**
 * @deprecated Use createPinInputFieldStyles instead
 */
export const createPinInputFieldStyles_legacy = createPinInputFieldStyles;
