/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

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
  padding: ${theme.spacing.xl};
  min-width: 500px;
  gap: ${theme.spacing.lg};
  border-radius: ${theme.radius.lg};
  background-color: ${theme.colors.background.primary};
  box-shadow: ${theme.shadows.md};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: ${theme.shadows.lg};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    min-width: 320px;
    padding: ${theme.spacing.lg};
  }
`;

/**
 * Creates styles for MFA enrollment title
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMFAEnrollmentTitleStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
  text-align: center;
  color: ${theme.colors.text.primary};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-weight: ${theme.typography.fontWeight.bold};
  font-size: ${theme.typography.fontSize['2xl']};
`;

/**
 * Creates styles for MFA enrollment description
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMFAEnrollmentDescriptionStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
  text-align: center;
  color: ${theme.colors.text.secondary};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.base};
  line-height: ${theme.typography.lineHeight.normal};
`;

/**
 * Creates styles for MFA method selection container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMethodSelectionStyles = (theme: ThemeTokens): string => css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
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
  padding: ${theme.spacing.lg};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    background-color: ${theme.colors.background.secondary};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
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
  border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
  background-color: ${theme.colors.brand?.['50'] || '#eff6ff'};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates styles for MFA method icon
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMethodIconStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  margin-bottom: ${theme.spacing.sm};
  color: ${theme.colors.text.primary};
`;

/**
 * Creates styles for MFA method name
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createMethodNameStyles = (theme: ThemeTokens): string => css`
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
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
  gap: ${theme.spacing.md};
  width: 100%;
  margin-top: ${theme.spacing.lg};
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
  padding: ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.base};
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
  padding: ${theme.spacing.xl};
  color: ${theme.colors.semantic.error};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.base};
  text-align: center;
`;

/**
 * Input field styles
 */
export const createInputStyles = (theme: ThemeTokens): string => css`
  width: 100%;
  padding: ${theme.spacing.md};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.base};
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
 * Button styles
 */
export const createButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary'): string => {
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
    secondary: css`
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border: 1px solid ${theme.colors.border.light};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.tertiary};
      }
    `
  };

  return css([baseStyles, variantStyles[variant]]);
};

/**
 * Complete state styles
 */
export const createCompleteStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.xl};
  text-align: center;
`;

/**
 * Success icon styles
 */
export const createSuccessIconStyles = (theme: ThemeTokens): string => css`
  font-size: 3rem;
  color: ${theme.colors.semantic.success};
`;

/**
 * Success title styles
 */
export const createSuccessTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
`;

/**
 * Success message styles
 */
export const createSuccessMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  color: ${theme.colors.text.secondary};
  margin: 0;
`;

/**
 * Legacy export for backward compatibility
 */
export const MFAEnrollmentContainerStyles = createMFAEnrollmentContainerStyles;
