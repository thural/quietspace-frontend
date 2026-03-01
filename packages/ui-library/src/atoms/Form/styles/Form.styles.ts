/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Creates base form styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Form variant
 * @param {ComponentSize} size - Form size
 * @returns {string} CSS string for form styling
 */
export const createFormStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'primary',
  size: ComponentSize = 'md'
): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.neutral[200]};
  border-radius: ${theme.radius.md};
  box-shadow: ${theme.shadows.sm};
  
  /* Size variations */
  ${size === 'xs' && css`
    padding: ${theme.spacing.sm};
    gap: ${theme.spacing.xs};
  `}
  
  ${size === 'sm' && css`
    padding: ${theme.spacing.md};
    gap: ${theme.spacing.sm};
  `}
  
  ${size === 'lg' && css`
    padding: ${theme.spacing.xl};
    gap: ${theme.spacing.lg};
  `}
  
  ${size === 'xl' && css`
    padding: ${theme.spacing.xxl};
    gap: ${theme.spacing.xl};
  `}
  
  /* Variant variations */
  ${variant === 'secondary' && css`
    background-color: ${theme.colors.neutral[50]};
    border-color: ${theme.colors.neutral[300]};
  `}
  
  ${variant === 'success' && css`
    border-color: ${theme.colors.semantic.success};
    background-color: ${theme.colors.semantic.info};
  `}
  
  ${variant === 'warning' && css`
    border-color: ${theme.colors.semantic.warning};
    background-color: ${theme.colors.semantic.warning};
  `}
  
  ${variant === 'danger' && css`
    border-color: ${theme.colors.semantic.error};
    background-color: ${theme.colors.semantic.error};
  `}
  
  ${variant === 'info' && css`
    border-color: ${theme.colors.semantic.info};
    background-color: ${theme.colors.semantic.info};
  `}
`;

/**
 * Creates form field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Field size
 * @param {boolean} hasError - Whether field has error
 * @returns {string} CSS string for field styling
 */
export const createFormFieldStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  hasError: boolean = false
): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  margin-bottom: ${theme.spacing.md};
  
  /* Size variations */
  ${size === 'xs' && css`
    margin-bottom: ${theme.spacing.sm};
  `}
  
  ${size === 'sm' && css`
    margin-bottom: ${theme.spacing.sm};
  `}
  
  ${size === 'lg' && css`
    margin-bottom: ${theme.spacing.lg};
  `}
  
  ${size === 'xl' && css`
    margin-bottom: ${theme.spacing.xl};
  `}
  
  /* Error state */
  ${hasError && css`
    margin-bottom: ${theme.spacing.sm};
  `}
`;

/**
 * Creates form label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Label size
 * @param {boolean} required - Whether field is required
 * @returns {string} CSS string for label styling
 */
export const createFormLabelStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  required: boolean = false
): string => css`
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  
  /* Size variations */
  ${size === 'xs' && css`
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${size === 'sm' && css`
    font-size: ${theme.typography.fontSize.sm};
  `}
  
  ${size === 'md' && css`
    font-size: ${theme.typography.fontSize.base};
  `}
  
  ${size === 'lg' && css`
    font-size: ${theme.typography.fontSize.lg};
  `}
  
  ${size === 'xl' && css`
    font-size: ${theme.typography.fontSize.xl};
  `}
  
  /* Required indicator */
  ${required && css`
    &::after {
      content: '*';
      color: ${theme.colors.semantic.error};
      font-weight: ${theme.typography.fontWeight.bold};
      margin-left: 2px;
    }
  `}
`;

/**
 * Creates form input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Input size
 * @param {boolean} hasError - Whether input has error
 * @param {boolean} disabled - Whether input is disabled
 * @returns {string} CSS string for input styling
 */
export const createFormInputStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  hasError: boolean = false,
  disabled: boolean = false
): string => css`
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.base};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.neutral[300]};
  border-radius: ${theme.radius.sm};
  background-color: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
  
  /* Size variations */
  ${size === 'xs' && css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${size === 'sm' && css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.sm};
  `}
  
  ${size === 'lg' && css`
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.lg};
  `}
  
  ${size === 'xl' && css`
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.xl};
  `}
  
  /* Focus state */
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  /* Error state */
  ${hasError && css`
    border-color: ${theme.colors.semantic.error};
    
    &:focus {
      border-color: ${theme.colors.semantic.error};
      box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
  `}
  
  /* Disabled state */
  ${disabled && css`
    background-color: ${theme.colors.neutral[100]};
    color: ${theme.colors.neutral[500]};
    cursor: not-allowed;
    
    &:focus {
      border-color: ${theme.colors.neutral[300]};
      box-shadow: none;
    }
  `}
`;

/**
 * Creates form error message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Error message size
 * @returns {string} CSS string for error styling
 */
export const createFormErrorStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md'
): string => css`
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.semantic.error};
  margin-top: ${theme.spacing.xs};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  
  /* Size variations */
  ${size === 'xs' && css`
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${size === 'sm' && css`
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${size === 'lg' && css`
    font-size: ${theme.typography.fontSize.base};
  `}
  
  ${size === 'xl' && css`
    font-size: ${theme.typography.fontSize.base};
  `}
  
  /* Error icon */
  &::before {
    content: '⚠';
    font-size: ${theme.typography.fontSize.sm};
  }
`;

/**
 * Creates form helper text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Helper text size
 * @returns {string} CSS string for helper text styling
 */
export const createFormHelperTextStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md'
): string => css`
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing.xs};
  
  /* Size variations */
  ${size === 'xs' && css`
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${size === 'sm' && css`
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${size === 'lg' && css`
    font-size: ${theme.typography.fontSize.base};
  `}
  
  ${size === 'xl' && css`
    font-size: ${theme.typography.fontSize.base};
  `}
`;

/**
 * Creates form submit button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Button variant
 * @param {ComponentSize} size - Button size
 * @param {boolean} loading - Whether button is loading
 * @returns {string} CSS string for submit button styling
 */
export const createFormSubmitButtonStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'primary',
  size: ComponentSize = 'md',
  loading: boolean = false
): string => css`
  font-family: ${theme.typography.fontFamily.sans[0]};
  font-weight: ${theme.typography.fontWeight.medium};
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border: none;
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.xs};
  
  /* Size variations */
  ${size === 'xs' && css`
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  `}
  
  ${size === 'sm' && css`
    padding: ${theme.spacing.xs} ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.sm};
  `}
  
  ${size === 'md' && css`
    font-size: ${theme.typography.fontSize.base};
  `}
  
  ${size === 'lg' && css`
    padding: ${theme.spacing.md} ${theme.spacing.xl};
    font-size: ${theme.typography.fontSize.lg};
  `}
  
  ${size === 'xl' && css`
    padding: ${theme.spacing.md} ${theme.spacing.xl};
    font-size: ${theme.typography.fontSize.xl};
  `}
  
  /* Variant variations */
  ${variant === 'primary' && css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.background.transparent};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.brand[600]};
    }
    
    &:active:not(:disabled) {
      background-color: ${theme.colors.brand[700]};
    }
  `}
  
  ${variant === 'secondary' && css`
    background-color: ${theme.colors.neutral[600]};
    color: ${theme.colors.background.transparent};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.neutral[700]};
    }
    
    &:active:not(:disabled) {
      background-color: ${theme.colors.neutral[800]};
    }
  `}
  
  ${variant === 'success' && css`
    background-color: ${theme.colors.semantic.success};
    color: ${theme.colors.background.transparent};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.semantic.success};
      filter: brightness(0.9);
    }
  `}
  
  ${variant === 'warning' && css`
    background-color: ${theme.colors.semantic.warning};
    color: ${theme.colors.background.transparent};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.semantic.warning};
      filter: brightness(0.9);
    }
  `}
  
  ${variant === 'danger' && css`
    background-color: ${theme.colors.semantic.error};
    color: ${theme.colors.background.transparent};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.semantic.error};
      filter: brightness(0.9);
    }
  `}
  
  ${variant === 'info' && css`
    background-color: ${theme.colors.semantic.info};
    color: ${theme.colors.background.transparent};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.semantic.info};
      filter: brightness(0.9);
    }
  `}
  
  ${variant === 'light' && css`
    background-color: ${theme.colors.neutral[100]};
    color: ${theme.colors.neutral[700]};
    border: 1px solid ${theme.colors.neutral[300]};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.neutral[200]};
    }
  `}
  
  ${variant === 'dark' && css`
    background-color: ${theme.colors.neutral[900]};
    color: ${theme.colors.background.transparent};
    
    &:hover:not(:disabled) {
      background-color: ${theme.colors.neutral[800]};
    }
  `}
  
  /* Loading state */
  ${loading && css`
    cursor: not-allowed;
    opacity: 0.7;
    
    &:hover {
      transform: none;
    }
  `}
  
  /* Disabled state */
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
    
    &:hover {
      transform: none;
    }
  `}
`;

/**
 * Creates responsive form styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createFormResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.md};
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    gap: ${theme.spacing.xs};
    padding: ${theme.spacing.sm};
  }
`;
