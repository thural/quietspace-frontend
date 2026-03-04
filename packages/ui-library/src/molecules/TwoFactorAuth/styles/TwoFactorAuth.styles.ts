/**
 * TwoFactorAuth Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for TwoFactorAuth component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates container styles for two-factor auth
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createTwoFactorAuthContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
  max-width: 400px;
`;

/**
 * Creates input field styles for two-factor auth
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether input has error
 * @returns {string} CSS string for input styling
 */
export const createTwoFactorAuthInputStyles = (theme: ThemeTokens, hasError: boolean = false): string => css`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.lg};
  font-family: ${theme.typography.fontFamily.mono.join(',')};
  text-align: center;
  background: ${hasError ? theme.colors.background.secondary : theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
  
  &:disabled {
    background: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.tertiary};
    cursor: not-allowed;
  }
`;

/**
 * Creates button styles for two-factor auth
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} disabled - Whether button is disabled
 * @returns {string} CSS string for button styling
 */
export const createTwoFactorAuthButtonStyles = (theme: ThemeTokens, disabled: boolean = false): string => css`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: none;
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  background: ${disabled ? theme.colors.background.tertiary : theme.colors.brand[500]};
  color: ${disabled ? theme.colors.text.tertiary : theme.colors.text.inverse};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:not(:disabled):hover {
    background: ${theme.colors.brand[600]};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;
