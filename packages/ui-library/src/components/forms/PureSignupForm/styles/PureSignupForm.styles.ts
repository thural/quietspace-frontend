/**
 * PureSignupForm Styles - Enterprise Emotion CSS Implementation
 * 
 * Enterprise-grade styling system with direct theme access patterns.
 * Follows 2025-2026 style standards with composable functions.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates main signup form styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {string} params.variant - Component variant
 * @param {string} params.size - Component size
 * @returns {string} CSS string for styling
 */
export const createSignupFormStyles = ({ 
  theme, 
  variant = 'default', 
  size = 'md' 
}: { 
  theme: ThemeTokens; 
  variant?: string; 
  size?: string; 
}): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.xl};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
  max-width: 450px;
  width: 100%;

  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
    margin: ${theme.spacing.md};
  }

  /* Size variants */
  ${size === 'sm' && css`
    padding: ${theme.spacing.md};
    gap: ${theme.spacing.md};
  `}

  ${size === 'lg' && css`
    padding: ${theme.spacing.xxl};
    gap: ${theme.spacing.xl};
    max-width: 550px;
  `}
`;

/**
 * Title styles for signup form
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const title = ({ theme }: { theme: ThemeTokens }): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  text-align: center;
  margin: 0 0 ${theme.spacing.lg} 0;
`;

/**
 * Form field styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const formField = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

/**
 * Button container styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const buttonContainer = ({ theme }: { theme: ThemeTokens }): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.lg};
`;

/**
 * Primary button styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @param {boolean} params.isLoading - Loading state
 * @returns {string} CSS string for styling
 */
export const primaryButton = ({ 
  theme, 
  isLoading = false 
}: { 
  theme: ThemeTokens; 
  isLoading?: boolean; 
}): string => css`
  background: ${theme.colors.brand?.['500'] || theme.colors.semantic.success};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: ${isLoading ? 'not-allowed' : 'pointer'};
  opacity: ${isLoading ? 0.7 : 1};
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: ${theme.colors.brand?.['600'] || theme.colors.semantic.warning};
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.lg};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500'] || theme.colors.semantic.success};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * Secondary button styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const secondaryButton = ({ theme }: { theme: ThemeTokens }): string => css`
  background: transparent;
  color: ${theme.colors.brand?.['500'] || theme.colors.semantic.success};
  border: none;
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.normal};
  cursor: pointer;
  text-decoration: underline;
  transition: all 0.2s ease;

  &:hover {
    color: ${theme.colors.brand?.['600'] || theme.colors.semantic.warning};
    background: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500'] || theme.colors.semantic.success};
    outline-offset: 2px;
  }
`;

/**
 * Secondary text styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const secondaryText = ({ theme }: { theme: ThemeTokens }): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Error message styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const errorMessage = ({ theme }: { theme: ThemeTokens }): string => css`
  background: ${theme.colors.background.secondary};
  color: ${theme.colors.semantic.error};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
`;

/**
 * Validation error styles
 * 
 * @param {Object} params - Style parameters
 * @param {ThemeTokens} params.theme - Theme tokens
 * @returns {string} CSS string for styling
 */
export const validationError = ({ theme }: { theme: ThemeTokens }): string => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.xs};
  margin-top: ${theme.spacing.xs};
`;
