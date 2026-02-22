import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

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
  padding: ${getSpacing(theme, 'xl')};
  min-width: 450px;
  gap: ${getSpacing(theme, 'lg')};
  border-radius: ${getRadius(theme, 'lg')};
  background-color: ${getColor(theme, 'background.primary')};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 720px) {
    min-width: 320px;
    padding: ${getSpacing(theme, 'lg')};
  }
`;

/**
 * Creates styles for the signup form title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSignupFormTitleStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'lg')};
  text-align: center;
  color: ${getColor(theme, 'text.primary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-weight: ${getTypography(theme, 'fontWeight.bold')};
  font-size: ${getTypography(theme, 'fontSize.h2')};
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
  gap: ${getSpacing(theme, 'md')};
  width: 100%;
  margin-bottom: ${getSpacing(theme, 'lg')};
`;

/**
 * Creates styles for the form inputs container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormInputsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(theme, 'md')};
  width: 100%;
  margin-bottom: ${getSpacing(theme, 'md')};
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
  gap: ${getSpacing(theme, 'sm')};
  margin-top: ${getSpacing(theme, 'md')};
  text-align: center;
`;

/**
 * Creates styles for the login text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createLoginTextStyles = (theme: ThemeTokens): string => css`
  color: ${getColor(theme, 'text.secondary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  margin-bottom: ${getSpacing(theme, 'xs')};
`;

/**
 * Legacy export for backward compatibility
 */
export const SignupFormContainerStyles = createSignupFormContainerStyles;
