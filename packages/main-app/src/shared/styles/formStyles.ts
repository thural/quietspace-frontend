/**
 * Form Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates form container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form container styling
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
 * Creates form group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form group styling
 */
export const createFormGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates form label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form label styling
 */
export const createFormLabelStyles = (theme: ThemeTokens): string => css`
  display: block;
  margin-bottom: ${theme.spacing.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates form error styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form error styling
 */
export const createFormErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.brand[500]};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates form success styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form success styling
 */
export const createFormSuccessStyles = (theme: ThemeTokens): string => css`
  color: #10b981;
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createFormContainerStyles instead */
export const FormContainer = 'legacy-form-container-style';

/** @deprecated Use createFormGroupStyles instead */
export const FormGroup = 'legacy-form-group-style';

/** @deprecated Use createFormLabelStyles instead */
export const FormLabel = 'legacy-form-label-style';

/** @deprecated Use createFormErrorStyles instead */
export const FormError = 'legacy-form-error-style';

/** @deprecated Use createFormSuccessStyles instead */
export const FormSuccess = 'legacy-form-success-style';

const styles = () => ({
  form: '',
  formGroup: '',
  label: '',
  error: '',
  success: '',
});

export default styles;
