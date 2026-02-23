/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates styles for SignupForm container using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSignupFormContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  min-width: 450px;
  gap: ${theme.spacing.lg};
  border-radius: ${theme.radius.lg};
  background-color: ${theme.colors.background.primary};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 720px) {
    min-width: 320px;
    padding: ${theme.spacing.lg};
  }
`;

/**
 * Creates styles for signup form title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSignupFormTitleStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
  text-align: center;
  color: ${theme.colors.text.primary};
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-weight: ${theme.typography.fontWeight.bold};
  font-size: ${theme.typography.fontSize['4xl']};
`;

/**
 * Creates styles for the signup form wrapper
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSignupFormStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  width: 100%;
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Creates styles for the form inputs container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormInputsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  width: 100%;
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates styles for the login section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createLoginSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.md};
  text-align: center;
`;

/**
 * Creates styles for the login text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createLoginTextStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Legacy export for backward compatibility
 */
export const SignupFormContainerStyles = createSignupFormContainerStyles;
