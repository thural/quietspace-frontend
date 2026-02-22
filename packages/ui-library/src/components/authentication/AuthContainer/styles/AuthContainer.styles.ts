import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';

/**
 * Creates styles for AuthContainer using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createAuthContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: ${getSpacing(theme, 'xl')};
  background: linear-gradient(135deg, ${getColor(theme, 'background.primary')} 0%, ${getColor(theme, 'background.secondary')} 100%);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, ${getColor(theme, 'primary')} 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, ${getColor(theme, 'secondary')} 0%, transparent 50%);
    opacity: 0.1;
    z-index: 0;
  }
  
  @media (max-width: 720px) {
    padding: ${getSpacing(theme, 'lg')};
  }
`;

/**
 * Creates styles for greeting section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createGreetingSectionStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  margin-bottom: ${getSpacing(theme, 'xl')};
  z-index: 1;
  position: relative;
`;

/**
 * Creates styles for brand title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBrandTitleStyles = (theme: ThemeTokens): string => css`
  color: ${getColor(theme, 'text.primary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-weight: ${getTypography(theme, 'fontWeight.bold')};
  font-size: 4rem;
  margin-bottom: ${getSpacing(theme, 'md')};
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 720px) {
    font-size: 3rem;
  }
`;

/**
 * Creates styles for primary text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPrimaryTextStyles = (theme: ThemeTokens): string => css`
  color: ${getColor(theme, 'text.secondary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: 1.5rem;
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  margin-bottom: ${getSpacing(theme, 'sm')};
  
  @media (max-width: 720px) {
    font-size: 1.2rem;
  }
`;

/**
 * Creates styles for secondary text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSecondaryTextStyles = (theme: ThemeTokens): string => css`
  color: ${getColor(theme, 'text.tertiary')};
  font-family: ${getTypography(theme, 'fontFamily.primary')};
  font-size: ${getTypography(theme, 'fontSize.md')};
  font-weight: ${getTypography(theme, 'fontWeight.regular')};
  margin-bottom: ${getSpacing(theme, 'lg')};
`;

/**
 * Creates styles for form container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${getColor(theme, 'background.primary')};
  border-radius: ${getRadius(theme, 'lg')};
  padding: ${getSpacing(theme, 'xl')};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid ${getColor(theme, 'border.primary')};
  z-index: 1;
  position: relative;
  min-width: 400px;
  
  @media (max-width: 720px) {
    min-width: 320px;
    padding: ${getSpacing(theme, 'lg')};
  }
`;

/**
 * Creates styles for security monitor section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSecurityMonitorStyles = (theme: ThemeTokens): string => css`
  background-color: ${getColor(theme, 'background.secondary')};
  border: 1px solid ${getColor(theme, 'border.secondary')};
  border-radius: ${getRadius(theme, 'md')};
  padding: ${getSpacing(theme, 'md')};
  margin-top: ${getSpacing(theme, 'lg')};
  z-index: 1;
  position: relative;
`;

/**
 * Legacy export for backward compatibility
 */
export const AuthContainerStyles = createAuthContainerStyles;
