/**
 * Button Unified Styles
 * 
 * Legacy Emotion CSS styles for backward compatibility.
 * RSD styles are in separate Button.rsd.styles.ts file.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Hybrid Architecture + RSD Multiplatform
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';

// Define types locally since they're not exported from interfaces
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export interface IButtonStyleConfig {
  variant?: ButtonVariant;
  size?: ComponentSize;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
}

/**
 * Type for CSS class names (string return type from @emotion/css)
 */
type CSSClassName = string;

/**
 * Creates base button styles using theme tokens
 * Consolidated from all button implementations with enterprise patterns
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for base button styling
 */
export const createBaseButtonStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${theme.radius.md};
  font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  outline: none;
  text-decoration: none;
  user-select: none;
  position: relative;
  overflow: hidden;
  vertical-align: middle;
  white-space: nowrap;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  &:focus-visible {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  /* Active state */
  &:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates variant-specific button styles
 * Consolidated from all implementations with comprehensive theme integration
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ButtonVariant} variant - Button variant
 * @param {IButtonStyleConfig} config - Style configuration
 * @returns {string} CSS string for variant styling
 */
export const createVariantStyles = (
  theme: ThemeTokens,
  variant?: ButtonVariant,
  config?: IButtonStyleConfig
): string => {
  const { outlined = false, gradient = false } = config || {};

  const variantStyles: Record<ButtonVariant, string> = {
    primary: css`
      background-color: ${gradient
        ? `linear-gradient(135deg, ${theme.colors.brand[500]}, ${theme.colors.brand[600]})`
        : theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      
      ${outlined && css`
        background-color: transparent;
        border: 2px solid ${theme.colors.brand[500]};
        color: ${theme.colors.brand[500]};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.brand[50]};
          color: ${theme.colors.brand[500]};
        }
      `}
      
      &:hover:not(:disabled) {
        ${outlined
        ? css`
            background-color: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
          `
        : css`
            background-color: ${gradient
            ? `linear-gradient(135deg, ${theme.colors.brand[600]}, ${theme.colors.brand[700]})`
            : theme.colors.brand[600]};
          `}
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `,

    secondary: css`
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.medium};
      
      ${outlined && css`
        background-color: transparent;
        border: 2px solid ${theme.colors.text.primary};
        color: ${theme.colors.text.primary};
      `}
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.dark};
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `,

    success: css`
      background-color: ${theme.colors.semantic.success};
      color: ${theme.colors.text.inverse};
      
      ${outlined && css`
        background-color: transparent;
        border: 2px solid ${theme.colors.semantic.success};
        color: ${theme.colors.semantic.success};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.semantic.success};
          color: ${theme.colors.text.inverse};
        }
      `}
      
      &:hover:not(:disabled) {
        ${outlined
        ? css`filter: brightness(0.9);`
        : css`background-color: #059669;`}
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `,

    warning: css`
      background-color: ${theme.colors.semantic.warning};
      color: ${theme.colors.text.primary};
      
      ${outlined && css`
        background-color: transparent;
        border: 2px solid ${theme.colors.semantic.warning};
        color: ${theme.colors.semantic.warning};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.semantic.warning};
          color: ${theme.colors.text.inverse};
        }
      `}
      
      &:hover:not(:disabled) {
        ${outlined
        ? css`
            background-color: ${theme.colors.semantic.warning};
            color: ${theme.colors.text.inverse};
          `
        : css`background-color: #d97706;`}
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `,

    danger: css`
      background-color: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      
      ${outlined && css`
        background-color: transparent;
        border: 2px solid ${theme.colors.semantic.error};
        color: ${theme.colors.semantic.error};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.semantic.error};
          color: ${theme.colors.text.inverse};
        }
      `}
      
      &:hover:not(:disabled) {
        ${outlined
        ? css`filter: brightness(0.9);`
        : css`background-color: #dc2626;`}
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `,

    info: css`
      background-color: ${theme.colors.semantic.info};
      color: ${theme.colors.text.inverse};
      
      ${outlined && css`
        background-color: transparent;
        border: 2px solid ${theme.colors.semantic.info};
        color: ${theme.colors.semantic.info};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.semantic.info};
          color: ${theme.colors.text.inverse};
        }
      `}
      
      &:hover:not(:disabled) {
        ${outlined
        ? css`filter: brightness(0.9);`
        : css`background-color: #0891b2;`}
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `,

    light: css`
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.light};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.medium};
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `,

    dark: css`
      background-color: ${theme.colors.neutral[800]};
      color: ${theme.colors.text.inverse};
      
      &:hover:not(:disabled) {
        background-color: ${theme.colors.neutral[900]};
        transform: translateY(-1px);
        box-shadow: ${theme.shadows.md};
      }
    `
  };

  return variantStyles[variant || 'primary'] || variantStyles.primary;
};

/**
 * Creates size-specific button styles
 * Consolidated from all implementations with responsive design
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Button size
 * @returns {string} CSS string for size styling
 */
export const createSizeStyles = (theme: ThemeTokens, size?: ComponentSize): string => {
  const paddingMap = {
    xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
    sm: `${theme.spacing.sm} ${theme.spacing.md}`,
    md: `${theme.spacing.md} ${theme.spacing.lg}`,
    lg: `${theme.spacing.lg} ${theme.spacing.xl}`,
    xl: `${theme.spacing.xl} ${theme.spacing.xxl}`
  };

  const fontSizeMap = {
    xs: theme.typography.fontSize.xs,
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg,
    xl: theme.typography.fontSize.xl
  };

  const minHeightMap = {
    xs: '1.5rem',
    sm: '2rem',
    md: '2.5rem',
    lg: '3rem',
    xl: '3.5rem'
  };

  return css`
    padding: ${paddingMap[size || 'md'] || paddingMap.md};
    font-size: ${fontSizeMap[size || 'md'] || fontSizeMap.md};
    min-height: ${minHeightMap[size || 'md'] || minHeightMap.md};
  `;
};

/**
 * Creates modifier-specific button styles
 * Consolidated from all implementations with enhanced features
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IButtonStyleConfig} config - Style configuration
 * @returns {string} CSS string for modifier styling
 */
export const createModifierStyles = (theme: ThemeTokens, config: IButtonStyleConfig): string => {
  const modifiers: string[] = [];
  const { fullWidth, rounded, loading, disabled, isPressed, hasFocus } = config;

  // Full width modifier
  if (fullWidth) {
    modifiers.push(css`width: 100%;`);
  }

  // Rounded modifier
  if (rounded) {
    modifiers.push(css`border-radius: 9999px;`);
  }

  // Loading modifier with enhanced spinner
  if (loading) {
    modifiers.push(css`
      position: relative;
      pointer-events: none;
      
      &::after {
        content: '';
        position: absolute;
        width: 1em;
        height: 1em;
        margin: auto;
        border: 2px solid transparent;
        border-top-color: currentColor;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `);
  }

  // Interactive states
  if (!disabled) {
    if (isPressed) {
      modifiers.push(css`transform: scale(0.98);`);
    } else if (hasFocus) {
      modifiers.push(css`transform: scale(1.02);`);
    }
  }

  return modifiers.join(' ');
};

/**
 * Creates responsive button styles
 * Enhanced responsive design from all implementations
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Button size
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens, size?: ComponentSize): string => {
  const responsiveSizeMap: Record<ComponentSize, string> = {
    xs: css`
      padding: ${theme.spacing.xs} ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.xs};
    `,

    sm: css`
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
    `,

    md: css`
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
    `,

    lg: css`
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.base};
    `,

    xl: css`
      padding: ${theme.spacing.lg} ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.base};
    `
  };

  return css`
    @media (max-width: ${theme.breakpoints.sm}) {
      ${responsiveSizeMap[size || 'md'] || responsiveSizeMap.md}
    }
    
    @media (max-width: ${theme.breakpoints.xs}) {
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
      min-height: 2rem;
    }
  `;
};

/**
 * Creates accessibility styles for the button
 * Enhanced accessibility features from all implementations
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for accessibility styling
 */
export const createAccessibilityStyles = (theme: ThemeTokens): string => css`
  /* High contrast mode support */
  @media (prefers-contrast: high) {
    border: 2px solid currentColor;
  }
  
  /* Reduced motion support */
  @media (prefers-reduced-motion: reduce) {
    transition: none;
    
    &::after {
      animation: none;
    }
  }
  
  /* Focus styles for keyboard navigation */
  &:focus-visible {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  /* Screen reader text */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

/**
 * Creates comprehensive button styles
 * Main style creation function that consolidates all styling approaches
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant
 * @param {ComponentSize} size - Button size
 * @param {IButtonStyleConfig} config - Style configuration
 * @returns {string} Complete CSS string for button styling
 */
export const createButtonStyles = (
  theme: ThemeTokens,
  variant: string,
  size: ComponentSize,
  config: IButtonStyleConfig
): string => {
  return css`
    ${createBaseButtonStyles(theme)};
    ${createVariantStyles(theme, variant as ButtonVariant, config)};
    ${createSizeStyles(theme, size)};
    ${createModifierStyles(theme, config)};
    ${createResponsiveStyles(theme, size)};
    ${createAccessibilityStyles(theme)};
  `;
};

/**
 * Creates button group styles
 * Additional utility for button groups
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button group styling
 */
export const createButtonGroupStyles = (theme: ThemeTokens): string => css`
  display: inline-flex;
  gap: ${theme.spacing.xs};
  
  & > button:not(:first-child):not(:last-child) {
    border-radius: 0;
  }
  
  & > button:first-child {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  
  & > button:last-child {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
  
  &.vertical {
    flex-direction: column;
    
    & > button:not(:first-child):not(:last-child) {
      border-radius: 0;
    }
    
    & > button:first-child {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }
    
    & > button:last-child {
      border-top-left-radius: 0;
      border-top-right-radius: 0;
    }
  }
`;
