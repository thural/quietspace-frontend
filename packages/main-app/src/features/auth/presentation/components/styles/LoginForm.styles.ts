/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * LoginForm Styles
 *
 * Enterprise-grade @emotion/css styles with composable functions
 * following 2025-2026 style standards:
 * - Base styles for consistent foundation
 * - Variant styles for different states and types
 * - Size styles for responsive design
 * - Composable helper functions for flexible styling
 * - Direct theme access (zero utility function overhead)
 * 
 * @author QuietSpace Team
 * @version 3.0.0
 * @since 2026-02-24
 */

/**
 * Base styles for LoginForm container
 * 
 * Provides the foundational styling for the login form
 * with direct theme token access for enterprise consistency.
 */
export const base = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 320px;
  max-width: 400px;
  width: 100%;
`;

/**
 * Variant styles for different form states
 * 
 * Provides styling variations for different form appearances
 * and states with comprehensive theme integration.
 */
export const variants = {
  /**
   * Default variant styling
   * 
   * @param {object} params - Theme parameters
   * @returns {string} Styled CSS for default variant
   */
  default: ({ theme }: { theme: ThemeTokens }) => css`
    background: ${theme.colors.background.primary};
    border-radius: ${theme.radius.lg};
    padding: ${theme.spacing.xl};
    box-shadow: ${theme.shadows.md};
    border: 1px solid ${theme.colors.border.light};
    
    /* Responsive design with theme breakpoints */
    @media (max-width: ${theme.breakpoints.sm}) {
      padding: ${theme.spacing.lg};
      min-width: 280px;
    }
    
    @media (max-width: ${theme.breakpoints.xs}) {
      padding: ${theme.spacing.md};
      min-width: 240px;
    }
  `,

  /**
   * Compact variant styling
   * 
   * @param {object} params - Theme parameters
   * @returns {string} Styled CSS for compact variant
   */
  compact: ({ theme }: { theme: ThemeTokens }) => css`
    background: ${theme.colors.background.primary};
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.lg};
    box-shadow: ${theme.shadows.sm};
    border: 1px solid ${theme.colors.border.light};
    min-width: 280px;
    max-width: 320px;
  `,

  /**
   * Minimal variant styling
   * 
   * @param {object} params - Theme parameters
   * @returns {string} Styled CSS for minimal variant
   */
  minimal: ({ theme }: { theme: ThemeTokens }) => css`
    background: transparent;
    border-radius: ${theme.radius.md};
    padding: ${theme.spacing.md};
    border: none;
    min-width: 260px;
    max-width: 300px;
  `
};

/**
 * Size styles for responsive design
 * 
 * Provides size variations for different screen sizes
 * and container constraints.
 */
export const sizes = {
  /**
   * Small size styling
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {SerializedStyles} Styled CSS for small size
   */
  sm: ({ theme }: { theme: ThemeTokens }) => css`
    min-width: 260px;
    max-width: 300px;
    padding: ${theme.spacing.md};
  `,

  /**
   * Medium size styling
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {SerializedStyles} Styled CSS for medium size
   */
  md: ({ theme }: { theme: ThemeTokens }) => css`
    min-width: 320px;
    max-width: 400px;
    padding: ${theme.spacing.lg};
  `,

  /**
   * Large size styling
   * 
   * @param {ThemeTokens} theme - Theme tokens for styling
   * @returns {SerializedStyles} Styled CSS for large size
   */
  lg: ({ theme }: { theme: ThemeTokens }) => css`
    min-width: 380px;
    max-width: 480px;
    padding: ${theme.spacing.xl};
  `
};

/**
 * Form title styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {SerializedStyles} CSS styles for form title
 */
export const title = ({ theme }: { theme: ThemeTokens }): SerializedStyles => css`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing.xl};
  text-align: center;
  text-transform: lowercase;
  letter-spacing: 0.5px;
`;

/**
 * Form field container styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {SerializedStyles} CSS styles for form field container
 */
export const formField = ({ theme }: { theme: ThemeTokens }): SerializedStyles => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.lg};
  width: 100%;
`;

/**
 * Button container styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {SerializedStyles} CSS styles for button container
 */
export const buttonContainer = ({ theme }: { theme: ThemeTokens }): SerializedStyles => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xl};
  width: 100%;
`;

/**
 * Primary button styles with loading state
 * 
 * @param {object} params - Button parameters
 * @returns {SerializedStyles} CSS styles for primary button
 */
export const primaryButton = ({
  theme,
  isLoading = false
}: {
  theme: ThemeTokens;
  isLoading?: boolean;
}): SerializedStyles => css`
  background: ${isLoading ? theme.colors.text.muted : theme.colors.brand?.['500']};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: ${isLoading ? 'not-allowed' : 'pointer'};
  transition: all ${theme.animation.duration.fast} ease;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${theme.colors.brand?.['600']};
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.sm};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background: ${theme.colors.border.medium};
    color: ${theme.colors.text.secondary};
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

/**
 * Secondary button styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {SerializedStyles} CSS styles for secondary button
 */
export const secondaryButton = ({ theme }: { theme: ThemeTokens }): SerializedStyles => css`
  background: transparent;
  color: ${theme.colors.brand?.['500']};
  border: 1px solid ${theme.colors.brand?.['500']};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ease;

  &:hover {
    background: ${theme.colors.brand?.['50']};
    color: ${theme.colors.brand?.['600']};
    transform: translateY(-1px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }
`;

/**
 * Text styles for secondary content
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {SerializedStyles} CSS styles for secondary text
 */
export const secondaryText = ({ theme }: { theme: ThemeTokens }): SerializedStyles => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${theme.spacing.md};
`;

/**
 * Error message styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {SerializedStyles} CSS styles for error messages
 */
export const errorMessage = ({ theme }: { theme: ThemeTokens }): SerializedStyles => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${theme.spacing.md};
  padding: ${theme.spacing.sm};
  background: ${theme.colors.background.tertiary};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
`;

/**
 * Validation error styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {SerializedStyles} CSS styles for validation errors
 */
export const validationError = ({ theme }: { theme: ThemeTokens }): SerializedStyles => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.xs};
  margin-top: ${theme.spacing.xs};
  text-align: left;
`;

/**
 * Composable helper function for LoginForm styling
 * 
 * Combines base, variant, and size styles for flexible
 * and maintainable component styling following 2025-2026 standards.
 * 
 * @param {object} params - Style parameters
 * @returns {string} Composed CSS styles
 */
export const createLoginFormStyles = ({
  variant = 'default',
  size = 'md',
  theme
}: {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  theme: ThemeTokens;
}): string => {
  const baseStyles = base;
  const variantStyles = variants[variant]({ theme });
  const sizeStyles = sizes[size]({ theme });

  return css`
    ${baseStyles};
    ${variantStyles};
    ${sizeStyles};
  `;
};

/**
 * Composable helper function for button styling
 * 
 * @param {object} params - Button style parameters
 * @returns {string} Composed CSS styles
 */
export const createButtonStyles = ({
  variant = 'primary',
  theme,
  isLoading = false
}: {
  variant?: 'primary' | 'secondary';
  theme: ThemeTokens;
  isLoading?: boolean;
}): string => {
  if (variant === 'secondary') {
    return secondaryButton({ theme });
  }
  return primaryButton({ theme, isLoading });
};

/**
 * Composable helper function for text styling
 * 
 * @param {object} params - Text style parameters
 * @returns {string} Composed CSS styles
 */
export const createTextStyles = ({
  variant = 'secondary',
  theme
}: {
  variant?: 'secondary' | 'error';
  theme: ThemeTokens;
}): string => {
  if (variant === 'error') {
    return errorMessage({ theme });
  }
  return secondaryText({ theme });
};
