/**
 * Form Control Component Styles - Enterprise Emotion CSS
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
 * Creates button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant ('primary' | 'secondary' | 'danger')
 * @returns {string} CSS string for button styling
 */
export const createButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' | 'danger' = 'primary'): string => css`
  display: block;
  margin-left: auto;
  padding: 0 ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.bold};
  border-radius: ${theme.radius.lg};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  border: none;
  outline: none;
  min-height: calc(${theme.spacing.lg} * 2);
  
  ${variant === 'secondary' ? css`
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.border.medium};
    }
    
    &:focus {
      outline: ${theme.border.sm} solid ${theme.colors.border.medium};
      outline-offset: 2px;
    }
  ` : variant === 'danger' ? css`
    background-color: #dc2626;
    color: ${theme.colors.text.inverse};
    
    &:hover {
      background-color: #dc2626;
      opacity: 0.8;
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.md};
    }
    
    &:focus {
      outline: ${theme.border.sm} solid #dc2626;
      outline-offset: 2px;
    }
  ` : css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    
    &:hover {
      background-color: ${theme.colors.brand[600]};
      transform: translateY(-1px);
      box-shadow: ${theme.shadows.md};
    }
    
    &:focus {
      outline: ${theme.border.sm} solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
  `}
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

/**
 * Creates control area styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for control area styling
 */
export const createControlAreaStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.md};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  svg {
    font-size: ${theme.typography.fontSize.lg};
    color: ${theme.colors.text.secondary};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  }

  &:hover svg {
    color: ${theme.colors.brand[500]};
  }
`;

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
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates form control group styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form control group styling
 */
export const createFormControlGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
  
  label {
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing.xs};
  }
`;

/**
 * Creates action buttons styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for action buttons styling
 */
export const createActionButtonsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  justify-content: flex-end;
  align-items: center;
  padding-top: ${theme.spacing.md};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
  }
`;

/**
 * Creates form header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form header styling
 */
export const createFormHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.lg};
  padding-bottom: ${theme.spacing.md};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

/**
 * Creates form title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form title styling
 */
export const createFormTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0;
`;

/**
 * Creates form description styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form description styling
 */
export const createFormDescriptionStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.normal};
  margin: 0 0 ${theme.spacing.md} 0;
`;

/**
 * Creates form error styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form error styling
 */
export const createFormErrorStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: #dc2626;
  font-weight: ${theme.typography.fontWeight.medium};
  margin-top: ${theme.spacing.xs};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates form success styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form success styling
 */
export const createFormSuccessStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: #16a34a;
  font-weight: ${theme.typography.fontWeight.medium};
  margin-top: ${theme.spacing.xs};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createButtonStyles instead */
export const Button = 'legacy-button-style';

/** @deprecated Use createControlAreaStyles instead */
export const ControlArea = 'legacy-control-area-style';

/** @deprecated Use createFormContainerStyles instead */
export const FormContainer = 'legacy-form-container-style';

/** @deprecated Use createFormControlGroupStyles instead */
export const FormControlGroup = 'legacy-form-control-group-style';

/** @deprecated Use createActionButtonsStyles instead */
export const ActionButtons = 'legacy-action-buttons-style';

/** @deprecated Use createFormHeaderStyles instead */
export const FormHeader = 'legacy-form-header-style';

/** @deprecated Use createFormTitleStyles instead */
export const FormTitle = 'legacy-form-title-style';

/** @deprecated Use createFormDescriptionStyles instead */
export const FormDescription = 'legacy-form-description-style';

/** @deprecated Use createFormErrorStyles instead */
export const FormError = 'legacy-form-error-style';

/** @deprecated Use createFormSuccessStyles instead */
export const FormSuccess = 'legacy-form-success-style';

export const FormControlStyles = {
  button: Button,
  controlArea: ControlArea,
  form: FormContainer,
  formControlGroup: FormControlGroup,
  actionButtons: ActionButtons,
  header: FormHeader,
  title: FormTitle,
  description: FormDescription,
  error: FormError,
  success: FormSuccess,
};

export default FormControlStyles;
