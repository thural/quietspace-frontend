/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates form container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadows.sm};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    box-shadow: ${theme.shadows.md};
  }
`;

/**
 * Creates form group styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates form label styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormLabelStyles = (theme: ThemeTokens): string => css`
  display: block;
  margin-bottom: ${theme.spacing.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates form error styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.brand[500]};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates form success styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createFormSuccessStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.semantic?.success || '#10b981'};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

// Legacy exports for backward compatibility
export const FormContainer = createFormContainerStyles;
export const FormGroup = createFormGroupStyles;
export const FormLabel = createFormLabelStyles;
export const FormError = createFormErrorStyles;
export const FormSuccess = createFormSuccessStyles;

// Legacy export for backward compatibility during migration
const styles = () => ({
  form: '',
  formGroup: '',
  label: '',
  error: '',
  success: '',
});

export default styles;
