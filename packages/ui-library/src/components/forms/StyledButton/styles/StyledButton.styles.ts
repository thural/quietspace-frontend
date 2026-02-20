/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseButtonStyles = (theme: ThemeTokens): string => css`
  border: none;
  border-radius: ${theme.radius.md};
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * Creates button variant styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'primary' | 'secondary' | 'outline'} variant - Button variant
 * @returns {string} CSS string for styling
 */
export const createVariantStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'outline'): string => css`
  ${variant === 'primary' && css`
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    &:hover:not(:disabled) {
      background: ${theme.colors.brand[600]};
    }
  `}
  ${variant === 'secondary' && css`
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    &:hover:not(:disabled) {
      background: ${theme.colors.background.tertiary};
    }
  `}
  ${variant === 'outline' && css`
    background: transparent;
    border: ${theme.border.sm} solid ${theme.colors.brand[500]};
    color: ${theme.colors.brand[500]};
    &:hover:not(:disabled) {
      background: ${theme.colors.brand[50]};
    }
  `}
`;

/**
 * Creates button size styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'sm' | 'md' | 'lg'} size - Button size
 * @returns {string} CSS string for styling
 */
export const createSizeStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg'): string => css`
  ${size === 'sm' && css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  `}
  ${size === 'lg' && css`
    padding: ${theme.spacing.sm} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.lg};
  `}
  ${size === 'md' && css`
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.base};
  `}
`;

/**
 * @deprecated Use createBaseButtonStyles instead
 */
export const BaseButtonStyles = createBaseButtonStyles;

/**
 * @deprecated Use createVariantStyles instead
 */
export const VariantStyles = createVariantStyles;

/**
 * @deprecated Use createSizeStyles instead
 */
export const SizeStyles = createSizeStyles;
