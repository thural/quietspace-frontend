/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base button styles
 */
export const BaseButtonStyles = (theme: ThemeTokens) => css`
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
 * Button variant styles
 */
export const VariantStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'outline') => css`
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
 * Button size styles
 */
export const SizeStyles = (theme: ThemeTokens, size: 'sm' | 'md' | 'lg') => css`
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
