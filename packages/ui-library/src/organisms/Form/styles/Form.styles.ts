/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Form layout type
 */
type FormLayout = 'vertical' | 'horizontal' | 'inline';

/**
 * Form size type
 */
type FormSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Form variant type
 */
type FormVariant = 'default' | 'compact' | 'spacious';

/**
 * Base form container styles
 */
export const formBase = css`
  display: block;
  width: 100%;
`;

/**
 * Form layout variants
 */
export const formLayouts = {
  vertical: css`
    display: block;
  `,
  horizontal: css`
    display: flex;
    flex-direction: row;
    align-items: flex-end;
  `,
  inline: css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  `,
};

/**
 * Form size variants
 */
export const formSizes = {
  xs: css`
    gap: var(--spacing-xs);
  `,
  sm: css`
    gap: var(--spacing-sm);
  `,
  md: css`
    gap: var(--spacing-md);
  `,
  lg: css`
    gap: var(--spacing-lg);
  `,
  xl: css`
    gap: var(--spacing-xl);
  `,
};

/**
 * Composable form container styles
 */
export const formContainerStyles = ({
  theme,
  layout = 'vertical',
  size = 'md',
  variant = 'default'
}: {
  theme: ThemeTokens;
  layout?: FormLayout;
  size?: FormSize;
  variant?: FormVariant;
}): string => css`
  ${formBase};
  ${formLayouts[layout]};
  ${formSizes[size]};
  
  ${variant === 'compact' && css`
    gap: ${theme.spacing.sm};
  `}
  
  ${variant === 'spacious' && css`
    gap: ${theme.spacing.lg};
  `}
`;

/**
 * Base form field styles
 */
export const formFieldBase = css`
  width: 100%;
  transition: all 0.2s ease;
`;

/**
 * Form field size variants
 */
export const formFieldSizes = {
  xs: css`
    padding: var(--spacing-xs) var(--spacing-sm);
    font-size: var(--font-size-xs);
    height: 28px;
  `,
  sm: css`
    padding: var(--spacing-sm) var(--spacing-sm);
    font-size: var(--font-size-sm);
    height: 32px;
  `,
  md: css`
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--font-size-base);
    height: 40px;
  `,
  lg: css`
    padding: var(--spacing-md) var(--spacing-md);
    font-size: var(--font-size-lg);
    height: 48px;
  `,
  xl: css`
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: var(--font-size-xl);
    height: 56px;
  `,
};

/**
 * Form field state variants
 */
export const formFieldStates = {
  default: ({ theme }: { theme: ThemeTokens }) => css`
    border: 1px solid ${theme.colors.border.medium};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand?.['500'] || '#007bff'};
      box-shadow: 0 0 0 2px ${theme.colors.brand?.['500'] || '#007bff'}20;
    }
  `,
  error: ({ theme }: { theme: ThemeTokens }) => css`
    border-color: ${theme.colors.semantic.error};
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.semantic.error};
      box-shadow: 0 0 0 2px ${theme.colors.semantic.error}20;
    }
  `,
  disabled: ({ theme }: { theme: ThemeTokens }) => css`
    background: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.tertiary};
    cursor: not-allowed;
    opacity: 0.6;
  `,
};

/**
 * Composable form field input styles
 */
export const formFieldInputStyles = ({
  theme,
  size = 'md',
  hasError = false,
  disabled = false
}: {
  theme: ThemeTokens;
  size?: FormSize;
  hasError?: boolean;
  disabled?: boolean;
}): string => css`
  ${formFieldBase};
  ${formFieldSizes[size]};
  ${hasError ? formFieldStates.error({ theme }) : formFieldStates.default({ theme })};
  ${disabled && formFieldStates.disabled({ theme })};
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
`;

/**
 * Form field label styles
 */
export const formFieldLabelStyles = ({
  theme,
  size = 'md',
  required = false
}: {
  theme: ThemeTokens;
  size?: FormSize;
  required?: boolean;
}): string => css`
  font-size: ${size === 'xs' ? theme.typography.fontSize.xs :
    size === 'sm' ? theme.typography.fontSize.sm :
      size === 'lg' ? theme.typography.fontSize.lg :
        size === 'xl' ? theme.typography.fontSize.xl :
          theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
  display: block;
  
  ${required && css`
    &::after {
      content: ' *';
      color: ${theme.colors.semantic.error};
    }
  `}
`;

/**
 * Form field error styles
 */
export const formFieldErrorStyles = ({
  theme,
  size = 'md'
}: {
  theme: ThemeTokens;
  size?: FormSize;
}): string => css`
  color: ${theme.colors.semantic.error};
  font-size: ${size === 'xs' ? theme.typography.fontSize.xs :
    size === 'sm' ? theme.typography.fontSize.sm :
      size === 'lg' ? theme.typography.fontSize.lg :
        size === 'xl' ? theme.typography.fontSize.xl :
          theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  margin-top: ${theme.spacing.xs};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Form field help text styles
 */
export const formFieldHelpTextStyles = ({
  theme,
  size = 'md'
}: {
  theme: ThemeTokens;
  size?: FormSize;
}): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${size === 'xs' ? theme.typography.fontSize.xs :
    size === 'sm' ? theme.typography.fontSize.sm :
      size === 'lg' ? theme.typography.fontSize.lg :
        size === 'xl' ? theme.typography.fontSize.xl :
          theme.typography.fontSize.xs};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Form actions container styles
 */
export const formActionsContainerStyles = ({
  theme,
  layout = 'vertical'
}: {
  theme: ThemeTokens;
  layout?: FormLayout;
}): string => css`
  display: flex;
  gap: ${theme.spacing.md};
  justify-content: ${layout === 'horizontal' ? 'flex-end' : 'flex-start'};
  margin-top: ${theme.spacing.lg};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

/**
 * Form action button variants
 */
export const formActionVariants = {
  primary: ({ theme }: { theme: ThemeTokens }) => css`
    background: ${theme.colors.brand?.['500'] || '#007bff'};
    border-color: ${theme.colors.brand?.['500'] || '#007bff'};
    color: white;
    
    &:hover:not(:disabled) {
      background: ${theme.colors.brand?.['600'] || '#0056b3'};
      border-color: ${theme.colors.brand?.['600'] || '#0056b3'};
    }
  `,
  secondary: ({ theme }: { theme: ThemeTokens }) => css`
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.medium};
    color: ${theme.colors.text.primary};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.border.dark};
    }
  `,
  danger: ({ theme }: { theme: ThemeTokens }) => css`
    background: ${theme.colors.semantic.error};
    border-color: ${theme.colors.semantic.error};
    color: white;
    
    &:hover:not(:disabled) {
      background: ${theme.colors.semantic.error};
      border-color: ${theme.colors.semantic.error};
      opacity: 0.8;
    }
  `,
  ghost: ({ theme }: { theme: ThemeTokens }) => css`
    background: transparent;
    border-color: transparent;
    color: ${theme.colors.text.secondary};
    
    &:hover:not(:disabled) {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  `,
};

/**
 * Form action button states
 */
export const formActionStates = {
  disabled: css`
    opacity: 0.6;
    cursor: not-allowed;
  `,
  loading: css`
    color: transparent;
    
    &::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid currentColor;
      border-radius: 50%;
      border-top-color: transparent;
      animation: spin 1s linear infinite;
      top: 50%;
      left: 50%;
      margin-left: -8px;
      margin-top: -8px;
    }
    
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
  focus: ({ theme }: { theme: ThemeTokens }) => css`
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand?.['500'] || '#007bff'}40;
  `,
};

/**
 * Composable form action button styles
 */
export const formActionStyles = ({
  theme,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false
}: {
  theme: ThemeTokens;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: FormSize;
  disabled?: boolean;
  loading?: boolean;
}): string => css`
  ${formFieldSizes[size]};
  ${formActionVariants[variant]({ theme })};
  ${disabled && formActionStates.disabled};
  ${loading && formActionStates.loading};
  ${!disabled && !loading && formActionStates.focus({ theme })};
  
  padding: ${size === 'xs' ? theme.spacing.xs :
    size === 'sm' ? theme.spacing.sm :
      size === 'lg' ? theme.spacing.md :
        size === 'xl' ? theme.spacing.lg :
          theme.spacing.sm} ${theme.spacing.lg};
  border-radius: ${theme.radius.md};
  font-weight: ${theme.typography.fontWeight.medium};
  border: 1px solid;
  cursor: ${disabled || loading ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  position: relative;
`;
