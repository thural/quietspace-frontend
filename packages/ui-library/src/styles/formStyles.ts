/**
 * Form Component Styles - Enterprise Emotion CSS
 */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

export const createFormContainerStyles = (theme: ThemeTokens) => css`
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

export const createFormGroupStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
`;

export const createFormLabelStyles = (theme: ThemeTokens) => css`
  display: block;
  margin-bottom: ${theme.spacing.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
`;

export const createFormErrorStyles = (theme: ThemeTokens) => css`
  color: ${theme.colors.brand[500]};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

export const createFormSuccessStyles = (theme: ThemeTokens) => css`
  color: ${theme.colors.semantic.success};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
`;

// Consolidated export for backward compatibility
export const FormStyles = {
  form: createFormContainerStyles,
  formGroup: createFormGroupStyles,
  label: createFormLabelStyles,
  error: createFormErrorStyles,
  success: createFormSuccessStyles,
};

export default FormStyles;
