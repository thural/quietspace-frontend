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
 * Creates styles for activation form button
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isLoading - Whether button is loading
 * @param {boolean} disabled - Whether button is disabled
 * @returns {string} CSS string for button styling
 */
export const createActivationButtonStyles = (theme: ThemeTokens, isLoading: boolean = false, disabled: boolean = false): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  background-color: ${theme.colors.brand?.[500] || theme.colors.text.primary};
  color: white;
  border: none;
  border-radius: ${theme.radius.md};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  opacity: ${isLoading ? 0.7 : 1};
  transition: opacity 0.3s ease;
  
  &:hover {
    opacity: ${disabled ? 0.7 : 0.9};
  }
`;

/**
 * Creates styles for resend button
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} canResend - Whether button can be clicked
 * @returns {string} CSS string for resend button styling
 */
export const createResendButtonStyles = (theme: ThemeTokens, canResend: boolean = true): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background-color: transparent;
  color: ${theme.colors.brand?.[500] || theme.colors.text.primary};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  cursor: ${canResend ? 'pointer' : 'not-allowed'};
  opacity: ${canResend ? 1 : 0.5};
  transition: opacity 0.3s ease;
  
  &:hover {
    opacity: ${canResend ? 0.8 : 0.5};
  }
`;

/**
 * Creates styles for button container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button container styling
 */
export const createButtonContainerStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.md};
`;

/**
 * Legacy export for backward compatibility
 */
export const ActivationContainerStyles = createActivationContainerStyles;
export const ActivationFormStyles = createActivationContainerStyles;
