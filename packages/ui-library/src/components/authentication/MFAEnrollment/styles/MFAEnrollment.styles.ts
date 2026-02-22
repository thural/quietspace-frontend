import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

/**
 * Creates styles for MFAEnrollment container using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMFAEnrollmentContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${getSpacing(theme, 'xl')};
  min-width: 500px;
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
 * Creates styles for MFA enrollment title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMFAEnrollmentTitleStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'lg')};
  text-align: center;
  color: ${getColor(theme, 'text.primary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-weight: ${getTypography(theme, 'fontWeight.bold')};
  font-size: ${getTypography(theme, 'fontSize.h2')};
`;

/**
 * Creates styles for MFA enrollment description
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMFAEnrollmentDescriptionStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${getSpacing(theme, 'lg')};
  text-align: center;
  color: ${getColor(theme, 'text.secondary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  line-height: 1.5;
`;

/**
 * Creates styles for MFA method selection container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMethodSelectionStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${getSpacing(theme, 'md')};
  margin-bottom: ${getSpacing(theme, 'lg')};
  width: 100%;
`;

/**
 * Creates styles for individual MFA method option
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMethodOptionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${getSpacing(theme, 'lg')};
  border: 2px solid ${getColor(theme, 'border.primary')};
  border-radius: ${getRadius(theme, 'md')};
  background-color: ${getColor(theme, 'background.primary')};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${getColor(theme, 'primary')};
    background-color: ${getColor(theme, 'background.secondary')};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

/**
 * Creates styles for selected MFA method
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSelectedMethodStyles = (theme: ThemeTokens): string => css`
  border-color: ${getColor(theme, 'primary')};
  background-color: ${getColor(theme, 'primary')};
  color: ${getColor(theme, 'text.inverse')};
`;

/**
 * Creates styles for MFA method icon
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMethodIconStyles = (theme: ThemeTokens): string => css`
  font-size: 2rem;
  margin-bottom: ${getSpacing(theme, 'sm')};
  color: ${getColor(theme, 'text.primary')};
`;

/**
 * Creates styles for MFA method name
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMethodNameStyles = (theme: ThemeTokens): string => css`
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  color: ${getColor(theme, 'text.primary')};
  text-align: center;
`;

/**
 * Creates styles for MFA enrollment form
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createEnrollmentFormStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${getSpacing(theme, 'md')};
  width: 100%;
  margin-top: ${getSpacing(theme, 'lg')};
`;

/**
 * Creates styles for loading state
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${getSpacing(theme, 'xl')};
  color: ${getColor(theme, 'text.secondary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
`;

/**
 * Creates styles for error state
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${getSpacing(theme, 'xl')};
  color: ${getColor(theme, 'error.primary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  text-align: center;
`;

/**
 * Legacy export for backward compatibility
 */
export const MFAEnrollmentContainerStyles = createMFAEnrollmentContainerStyles;
