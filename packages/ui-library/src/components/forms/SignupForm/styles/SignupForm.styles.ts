/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * SignupForm Styles
 *
 * Enterprise-grade @emotion/css styles with theme dependency injection
 * Java-style documentation and explicit typing.
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

/**
 * Creates styles for the SignupForm container
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the form container
 */
export const createSignupFormContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.xl};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
  min-width: 380px;
  max-width: 450px;
  width: 100%;

  /* Responsive design with theme breakpoints */
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
    min-width: 320px;
    max-width: 380px;
  }

  @media (max-width: ${theme.breakpoints.xs}) {
    padding: ${theme.spacing.md};
    min-width: 280px;
    max-width: 320px;
  }
`;

/**
 * Creates styles for the form title
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the form title
 */
export const createSignupFormTitleStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing.xl};
  text-align: center;
  text-transform: lowercase;
  letter-spacing: 0.5px;
`;

/**
 * Creates styles for the form content container
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the form content
 */
export const createFormContentStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: 100%;
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Creates styles for form inputs
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for form inputs
 */
export const createFormInputStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  border: 1px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
  transition: all ${theme.animation.duration.fast} ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.brand?.['500']};
    box-shadow: 0 0 0 2px ${theme.colors.brand?.['100']};
  }

  &:hover {
    border-color: ${theme.colors.border.medium};
  }

  &::placeholder {
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * Creates styles for the submit button
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the submit button
 */
export const createSubmitButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  background: ${theme.colors.brand?.['500']};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ease;
  width: 100%;
  margin-bottom: ${theme.spacing.md};

  &:hover {
    background: ${theme.colors.brand?.['600']};
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.sm};
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background: ${theme.colors.border.medium};
    color: ${theme.colors.text.secondary};
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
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
  text-align: center;
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates styles for the secondary button
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for the secondary button
 */
export const createSecondaryButtonStyles = (theme: ThemeTokens): string => css`
  background: transparent;
  color: ${theme.colors.brand?.['500']};
  border: 1px solid ${theme.colors.brand?.['500']};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ease;

  &:hover {
    background: ${theme.colors.brand?.['50']};
    color: ${theme.colors.brand?.['600']};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand?.['100']};
  }
`;

/**
 * Creates styles for error messages
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for error messages
 */
export const createErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  padding: ${theme.spacing.sm};
  background: ${theme.colors.background.tertiary};
  border: 1px solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates styles for loading spinner
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for loading spinner
 */
export const createLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.brand?.['500']};
`;

/**
 * Creates styles for input validation errors
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @returns {string} CSS styles for validation errors
 */
export const createValidationErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize.xs};
  margin-top: ${theme.spacing.xs};
  text-align: left;
`;
