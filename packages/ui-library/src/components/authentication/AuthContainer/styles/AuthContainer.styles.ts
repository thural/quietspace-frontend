/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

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
  padding: ${theme.spacing.xl};
  background: linear-gradient(135deg, ${theme.colors.background.primary} 0%, ${theme.colors.background.secondary} 100%);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, ${theme.colors.background.primary} 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, ${theme.colors.background.secondary} 0%, transparent 50%);
    opacity: 0.1;
    z-index: 0;
  }

  @media (max-width: 720px) {
    padding: ${theme.spacing.lg};
  }
`;

/**
 * Creates styles for greeting section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createGreetingSectionStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  margin-bottom: ${theme.spacing.xl};
  z-index: 1;
  position: relative;
`;

/**
 * Creates styles for brand title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBrandTitleStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic.success};
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-weight: ${theme.typography.fontWeight.bold};
  font-size: 4rem;
  margin-bottom: ${theme.spacing.md};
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
  color: ${theme.colors.semantic.info};
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: 1.5rem;
  font-weight: ${theme.typography.fontWeight.medium};
  margin-bottom: ${theme.spacing.sm};
  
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
  color: ${theme.colors.semantic.warning};
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: 1.5rem;
  font-weight: ${theme.typography.fontWeight.medium};
  margin-bottom: ${theme.spacing.lg};
  
  @media (max-width: 720px) {
    font-size: 1.2rem;
  }
`;

/**
 * Creates styles for form container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  padding: ${theme.spacing.xl};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid ${theme.colors.border.light};
  z-index: 1;
  position: relative;
  min-width: 400px;
  
  @media (max-width: 720px) {
    min-width: 320px;
    padding: ${theme.spacing.lg};
  }
`;

/**
 * Creates styles for security monitor section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createSecurityMonitorStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.secondary};
  border: 1px solid ${theme.colors.border.dark};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  margin-top: ${theme.spacing.lg};
  z-index: 1;
  position: relative;
`;

/**
 * Legacy export for backward compatibility
 */
export const AuthContainerStyles = createAuthContainerStyles;
