/**
 * MFAVerification Styles
 * 
 * Enterprise-grade @emotion/css styles with direct theme access.
 * Following 2025-2026 style guidelines with composable functions.
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-24
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * Main container styles for MFA verification
 */
export const createMFAVerificationContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.md};
  max-width: 600px;
  margin: 0 auto;
`;

/**
 * Title styles for MFA verification
 */
export const createMFAVerificationTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing.md} 0;
  text-align: center;
`;

/**
 * Description styles for MFA verification
 */
export const createMFAVerificationDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  text-align: center;
  margin: 0 0 ${theme.spacing.lg} 0;
  line-height: ${theme.typography.lineHeight.normal};
`;

/**
 * Method selection container styles
 */
export const createMethodSelectionContainerStyles = (theme: ThemeTokens): string => css`
  display: grid;
  gap: ${theme.spacing.md};
  grid-template-columns: 1fr;
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Method option styles
 */
export const createMethodOptionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.lg};
  background-color: ${theme.colors.background.primary};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  text-align: left;
  width: 100%;

  &:hover {
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.lg};
  }
`;

/**
 * Method icon styles
 */
export const createMethodIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['3xl']};
  color: ${theme.colors.text.primary};
`;

/**
 * Method content styles
 */
export const createMethodContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
`;

/**
 * Method name styles
 */
export const createMethodNameStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing.xs} 0;
`;

/**
 * Method description styles
 */
export const createMethodDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin: 0;
`;

/**
 * Method arrow styles
 */
export const createMethodArrowStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  color: ${theme.colors.text.secondary};
`;

/**
 * Verification interface container styles
 */
export const createVerificationInterfaceContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Back button styles
 */
export const createBackButtonStyles = (theme: ThemeTokens): string => css`
  background: none;
  border: none;
  font-size: ${theme.typography.fontSize.lg};
  cursor: pointer;
  color: ${theme.colors.text.secondary};
  padding: ${theme.spacing.xs};
`;

/**
 * Input field styles
 */
export const createInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize['2xl']};
  text-align: center;
  letter-spacing: ${theme.typography.letterSpacing.wide};
  font-family: ${theme.typography.fontFamily.mono.join(', ')};
  font-weight: ${theme.typography.fontWeight.semibold};
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};

  &:focus {
    outline: none;
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &:disabled {
    background-color: ${theme.colors.background.tertiary};
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * Warning text styles
 */
export const createWarningTextStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.semantic.warning};
  margin-top: ${theme.spacing.sm};
`;

/**
 * Button styles
 */
export const createButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'danger' = 'primary'): string => {
  const baseStyles = css`
    width: 100%;
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    border: none;
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    text-align: center;
    margin-top: ${theme.spacing.md};

    &:disabled {
      background-color: ${theme.colors.background.tertiary};
      color: ${theme.colors.text.tertiary};
      cursor: not-allowed;
      opacity: 0.6;
    }
  `;

  const variantStyles = {
    primary: css`
      background-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      color: ${theme.colors.text.inverse};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.brand?.['600'] || '#2563eb'};
      }
    `,
    danger: css`
      background-color: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.semantic.warning};
      }
    `
  };

  return css([baseStyles, variantStyles[variant]]);
};

/**
 * Alert container styles
 */
export const createAlertContainerStyles = (theme: ThemeTokens): string => css`
  background-color: ${theme.colors.background.tertiary};
  border: 1px solid: ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Alert title styles
 */
export const createAlertTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: #b91c1c;
  margin: 0 0 ${theme.spacing.sm} 0;
`;

/**
 * Alert message styles
 */
export const createAlertMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: #b91c1c;
  margin: 0;
`;

/**
 * Info container styles
 */
export const createInfoContainerStyles = (theme: ThemeTokens): string => css`
  background-color: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.xl};
  text-align: center;
`;

/**
 * Info icon styles
 */
export const createInfoIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['4xl']};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Info title styles
 */
export const createInfoTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: #0369a1;
  margin: 0 0 ${theme.spacing.sm} 0;
`;

/**
 * Info message styles
 */
export const createInfoMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: #0369a1;
  margin: 0 0 ${theme.spacing.md} 0;
`;

/**
 * Success container styles
 */
export const createSuccessContainerStyles = (theme: ThemeTokens): string => css`
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.xl};
  text-align: center;
`;

/**
 * Success icon styles
 */
export const createSuccessIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['4xl']};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Success title styles
 */
export const createSuccessTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: #166534;
  margin: 0 0 ${theme.spacing.sm} 0;
`;

/**
 * Success message styles
 */
export const createSuccessMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: #166534;
  margin: 0;
`;

/**
 * Loading state styles
 */
export const createLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing['5xl']};
  color: ${theme.colors.text.secondary};
`;

/**
 * Loading icon styles
 */
export const createLoadingIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['3xl']};
  margin-bottom: ${theme.spacing.md};
`;
