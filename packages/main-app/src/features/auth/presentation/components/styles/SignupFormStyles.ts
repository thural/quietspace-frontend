/**
 * Signup Form Component Styles - Enterprise Emotion CSS
 * 
 * Decoupled styles for SignupForm component following enterprise patterns.
 * All styles are extracted into separate functions with comprehensive JSDoc.
 * 
 * @author QuietSpace Frontend Team
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates form container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form container styling
 */
export const createFormContainerStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  padding: ${theme.spacing.xl};
  box-shadow: 0 8px 32px ${theme.colors.shadow.medium};
  border: 1px solid ${theme.colors.border};
  min-width: 380px;
  max-width: 450px;
`;

/**
 * Creates form title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xl};
  text-align: center;
  text-transform: capitalize;
`;

/**
 * Creates form field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form field styling
 */
export const createFormFieldStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates button container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button container styling
 */
export const createButtonContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xl};
`;

/**
 * Creates primary button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isLoading - Whether button is loading
 * @returns {string} CSS string for button styling
 */
export const createPrimaryButtonStyles = (theme: ThemeTokens, isLoading: boolean = false): string => css`
  background: ${isLoading ? theme.colors.text.muted : theme.colors.brand?.['500']};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  font-size: ${theme.typography.fontSize.md};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: ${isLoading ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease-in-out;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${theme.colors.brand?.['600']};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px ${theme.colors.shadow.medium};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

/**
 * Creates secondary button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button styling
 */
export const createSecondaryButtonStyles = (theme: ThemeTokens): string => css`
  background: transparent;
  color: ${theme.colors.brand?.['500']};
  border: 1px solid ${theme.colors.brand?.['500']};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    background: ${theme.colors.brand?.['50']};
    transform: translateY(-1px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }
`;

/**
 * Creates text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for text styling
 */
export const createTextStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  text-align: center;
  margin-top: ${theme.spacing.md};
`;

/**
 * Creates error message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.error?.['500']};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${theme.spacing.md};
  padding: ${theme.spacing.sm};
  background: ${theme.colors.error?.['50']};
  border: 1px solid ${theme.colors.error?.['200']};
  border-radius: ${theme.radius.sm};
`;
