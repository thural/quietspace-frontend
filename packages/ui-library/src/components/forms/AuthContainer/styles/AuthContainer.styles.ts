/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * AuthContainer Styles
 *
 * Enterprise-grade @emotion/css styles with theme dependency injection
 * Java-style documentation and explicit typing.
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

/**
 * Creates styles for the AuthContainer
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the auth container
 */
export const createAuthContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: ${theme.spacing.lg};
  background: ${theme.colors.background.primary};
  
  /* Responsive design with theme breakpoints */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
  }
`;

/**
 * Creates styles for the greeting section
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the greeting section
 */
export const createGreetingSectionStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  margin-bottom: ${theme.spacing.xl};
  max-width: 400px;
`;

/**
 * Creates styles for the brand title
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the brand title
 */
export const createBrandTitleStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize['4xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing.lg};
  text-transform: lowercase;
  letter-spacing: 1px;
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize['3xl']};
  }
`;

/**
 * Creates styles for the primary text
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for primary text
 */
export const createPrimaryTextStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.medium};
  margin-bottom: ${theme.spacing.sm};
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.base};
  }
`;

/**
 * Creates styles for the secondary text
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for secondary text
 */
export const createSecondaryTextStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.normal};
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.xs};
  }
`;

/**
 * Creates styles for the form container
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the form container
 */
export const createFormContainerStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  max-width: 450px;
`;

/**
 * Creates styles for the security monitor section
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for security monitor section
 */
export const createSecurityMonitorStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.xl};
  padding: ${theme.spacing.lg};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.lg};
  background: ${theme.colors.background.secondary};
  width: 100%;
  max-width: 450px;
  
  /* Responsive design */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
    margin-top: ${theme.spacing.xl};
  }
`;

/**
 * Creates styles for the security monitor title
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for security monitor title
 */
export const createSecurityMonitorTitleStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.semibold};
  margin-bottom: ${theme.spacing.sm};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;
