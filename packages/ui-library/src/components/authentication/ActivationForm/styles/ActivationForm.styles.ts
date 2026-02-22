import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

/**
 * Creates styles for ActivationForm component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createActivationContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${getSpacing(theme, 'lg')};
  min-width: 400px;
  gap: ${getSpacing(theme, 'md')};
  border-radius: ${getRadius(theme, 'lg')};
  background-color: ${getColor(theme, 'background.secondary')};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 720px) {
    min-width: 320px;
    padding: ${getSpacing(theme, 'md')};
  }
`;

/**
 * Creates styles for the activation form title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createActivationTitleStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'md')};
  text-align: center;
  color: ${getColor(theme, 'text.primary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-weight: ${getTypography(theme, 'fontWeight.bold')};
  font-size: ${getTypography(theme, 'fontSize.h2')};
`;

/**
 * Creates styles for the activation form description text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createActivationTextStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'sm')};
  text-align: center;
  color: ${getColor(theme, 'text.secondary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  line-height: ${getTypography(theme, 'lineHeight.md')};
`;

/**
 * Creates styles for the email display text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createEmailTextStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'lg')};
  text-align: center;
  color: ${getColor(theme, 'text.primary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
`;

/**
 * Creates styles for the activation form wrapper
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createActivationFormStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${getSpacing(theme, 'md')};
  width: 100%;
  margin-bottom: ${getSpacing(theme, 'lg')};
`;

/**
 * Creates styles for the resend code section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResendSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${getSpacing(theme, 'sm')};
  margin-top: ${getSpacing(theme, 'md')};
`;

/**
 * Legacy export for backward compatibility
 */
export const ActivationContainerStyles = createActivationContainerStyles;
