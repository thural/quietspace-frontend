/**
 * FormField Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for FormField component following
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
 * FormField layout type
 */
type FormFieldLayout = 'vertical' | 'horizontal' | 'inline';

/**
 * FormField size type
 */
type FormFieldSize = 'small' | 'medium' | 'large';

/**
 * Creates container styles for form field
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FormFieldLayout} layout - Layout direction
 * @returns {string} CSS string for container styling
 */
export const createFormFieldContainerStyles = (theme: ThemeTokens, layout: FormFieldLayout = 'vertical'): string => css`
  display: ${layout === 'inline' ? 'inline-flex' : 'flex'};
  flex-direction: ${layout === 'horizontal' ? 'row' : 'column'};
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
  
  ${layout === 'horizontal' && css`
    align-items: center;
  `}
  
  ${layout === 'inline' && css`
    align-items: center;
    margin-right: ${theme.spacing.md};
    margin-bottom: 0;
  `}
`;

/**
 * Creates label styles for form field
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} required - Whether field is required
 * @returns {string} CSS string for label styling
 */
export const createFormFieldLabelStyles = (theme: ThemeTokens, required: boolean = false): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
  
  ${required && css`
    &::after {
      content: ' *';
      color: ${theme.colors.semantic.error};
    }
  `}
`;

/**
 * Creates input styles for form field
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {FormFieldSize} size - Input size
 * @param {boolean} hasError - Whether input has error
 * @returns {string} CSS string for input styling
 */
export const createFormFieldInputStyles = (
  theme: ThemeTokens,
  size: FormFieldSize = 'medium',
  hasError: boolean = false
): string => {
  const sizeStyles = {
    small: css`padding: ${theme.spacing.xs}; font-size: ${theme.typography.fontSize.sm};`,
    large: css`padding: ${theme.spacing.md}; font-size: ${theme.typography.fontSize.lg};`,
    medium: css`padding: ${theme.spacing.sm}; font-size: ${theme.typography.fontSize.base};`
  };

  return css`
    ${sizeStyles[size]}
    border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
    border-radius: ${theme.radius.sm};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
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
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
  `;
};

/**
 * Creates error message styles for form field
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
export const createFormFieldErrorStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.semantic.error};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Creates help text styles for form field
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for help text styling
 */
export const createFormFieldHelpTextStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.xs};
`;

// Legacy exports for backward compatibility
/** @deprecated Use createFormFieldContainerStyles instead */
export const FormFieldContainer = (theme: any, layout: FormFieldLayout = 'vertical') => css`
  display: ${layout === 'inline' ? 'inline-flex' : 'flex'};
  flex-direction: ${layout === 'horizontal' ? 'row' : 'column'};
  gap: ${theme?.spacing?.sm || '8px'};
  margin-bottom: ${theme?.spacing?.md || '12px'};
  ${layout === 'horizontal' && css`align-items: center;`}
  ${layout === 'inline' && css`align-items: center; margin-right: ${theme?.spacing?.md || '12px'}; margin-bottom: 0;`}
`;

/** @deprecated Use createFormFieldLabelStyles instead */
export const LabelStyles = (theme: any, required: boolean = false) => css`
  font-size: ${theme?.typography?.fontSize?.sm || '14px'};
  font-weight: ${theme?.typography?.fontWeight?.medium || '500'};
  color: ${theme?.colors?.text?.primary || '#000'};
  margin-bottom: ${theme?.spacing?.xs || '4px'};
  ${required && css`&::after { content: ' *'; color: ${theme?.colors?.semantic?.error || '#dc3545'}; }`}
`;

/** @deprecated Use createFormFieldInputStyles instead */
export const InputStyles = (theme: any, size: FormFieldSize = 'medium', hasError: boolean = false) => css`
  padding: ${(() => {
    switch (size) {
      case 'small': return theme?.spacing?.xs || '4px';
      case 'large': return theme?.spacing?.md || '12px';
      default: return theme?.spacing?.sm || '8px';
    }
  })()};
  border: 1px solid ${hasError ? theme?.colors?.semantic?.error : theme?.colors?.border?.medium};
  border-radius: ${theme?.radius?.sm || '4px'};
  font-size: ${(() => {
    switch (size) {
      case 'small': return theme?.typography?.fontSize?.sm || '14px';
      case 'large': return theme?.typography?.fontSize?.lg || '18px';
      default: return theme?.typography?.fontSize?.base || '16px';
    }
  })()};
  background: ${theme?.colors?.background?.primary || '#fff'};
  color: ${theme?.colors?.text?.primary || '#000'};
  transition: all ${theme?.animation?.duration?.fast || '0.15s'} ${theme?.animation?.easing?.ease || 'ease'};
  &:focus { outline: none; border-color: ${theme?.colors?.brand?.[500] || '#007bff'}; }
  &:disabled { background: ${theme?.colors?.background?.tertiary || '#f5f5f5'}; }
  &::placeholder { color: ${theme?.colors?.text?.tertiary || '#999'}; }
`;

/** @deprecated Use createFormFieldErrorStyles instead */
export const ErrorStyles = (theme: any) => css`
  font-size: ${theme?.typography?.fontSize?.xs || '12px'};
  color: ${theme?.colors?.semantic?.error || '#dc3545'};
  margin-top: ${theme?.spacing?.xs || '4px'};
`;

/** @deprecated Use createFormFieldHelpTextStyles instead */
export const HelpTextStyles = (theme: any) => css`
  font-size: ${theme?.typography?.fontSize?.xs || '12px'};
  color: ${theme?.colors?.text?.secondary || '#666'};
  margin-top: ${theme?.spacing?.xs || '4px'};
`;
