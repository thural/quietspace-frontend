/**
 * ErrorFallback Component Styles
 * 
 * Enterprise-grade error fallback styles using Emotion CSS with
 * theme integration. Includes container, card, buttons, and
 * responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates error fallback container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error fallback container styling
 */
export const createErrorFallbackContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: ${theme.colors.background.secondary};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

/**
 * Creates error card styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error card styling
 */
export const createErrorCardStyles = (theme: ThemeTokens): string => css`
  max-width: 28rem;
  width: 100%;
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
`;

/**
 * Creates error content styles using theme tokens
 * @returns {string} CSS string for error content styling
 */
export const createErrorContentStyles = (): string => css`
  text-align: center;
`;

/**
 * Creates error icon container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error icon container styling
 */
export const createErrorIconContainerStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Creates error title styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error title styling
 */
export const createErrorTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates error message styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error message styling
 */
export const createErrorMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing.xl};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

/**
 * Creates action buttons container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for action buttons container styling
 */
export const createActionButtonsContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Creates styled button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'primary' | 'secondary'} variant - Button variant
 * @returns {string} CSS string for styled button styling
 */
export const createStyledButtonStyles = (
  theme: ThemeTokens,
  variant: 'primary' | 'secondary' = 'primary'
): string => css`
  width: 100%;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border: ${theme.border.sm} solid ${variant === 'primary'
    ? theme.colors.brand[500]
    : theme.colors.border.medium};
  background-color: ${variant === 'primary'
    ? theme.colors.brand[500]
    : 'transparent'};
  color: ${variant === 'primary'
    ? theme.colors.text.inverse
    : theme.colors.brand[500]};
  border-radius: ${theme.radius.md};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.md};
    ${variant === 'primary' && css`
      background-color: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
    `}
    ${variant === 'secondary' && css`
      background-color: ${theme.colors.background.secondary};
      border-color: ${theme.colors.border.dark};
      color: ${theme.colors.brand[500]};
    `}
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

/**
 * Creates error details styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error details styling
 */
export const createErrorDetailsStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.lg};
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background.tertiary};
  border-radius: ${theme.radius.md};
  font-family: 'monospace';
  font-size: 12px;
  color: ${theme.colors.text.secondary};
  text-align: left;
  border: ${theme.border.xs} solid ${theme.colors.border.light};
`;

/**
 * Creates error code styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error code styling
 */
export const createErrorCodeStyles = (theme: ThemeTokens): string => css`
  display: inline-block;
  margin-top: ${theme.spacing.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  background-color: ${theme.colors.background.tertiary};
  color: ${theme.colors.text.secondary};
  border-radius: ${theme.radius.sm};
  font-size: 11px;
  font-weight: ${theme.typography.fontWeight.medium};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

// ============================================================================
// LEGACY EXPORTS (Deprecated - Use create* functions instead)
// ============================================================================

/**
 * @deprecated Use createErrorFallbackContainerStyles instead
 */
export const errorFallbackContainerStyles = createErrorFallbackContainerStyles;

/**
 * @deprecated Use createErrorCardStyles instead
 */
export const errorCardStyles = createErrorCardStyles;

/**
 * @deprecated Use createErrorContentStyles instead
 */
export const errorContentStyles = createErrorContentStyles;

/**
 * @deprecated Use createErrorIconContainerStyles instead
 */
export const errorIconContainerStyles = createErrorIconContainerStyles;

/**
 * @deprecated Use createErrorTitleStyles instead
 */
export const errorTitleStyles = createErrorTitleStyles;

/**
 * @deprecated Use createErrorMessageStyles instead
 */
export const errorMessageStyles = createErrorMessageStyles;

/**
 * @deprecated Use createActionButtonsContainerStyles instead
 */
export const actionButtonsContainerStyles = createActionButtonsContainerStyles;

/**
 * @deprecated Use createStyledButtonStyles instead
 */
export const styledButtonStyles = createStyledButtonStyles;

/**
 * @deprecated Use createErrorDetailsStyles instead
 */
export const errorDetailsStyles = createErrorDetailsStyles;

/**
 * @deprecated Use createErrorCodeStyles instead
 */
export const errorCodeStyles = createErrorCodeStyles;
