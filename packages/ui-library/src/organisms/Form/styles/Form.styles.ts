/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Form container styles
 */
export const formContainerStyles = (theme: ThemeTokens, layout: string = 'vertical', size: string = 'md') => css`
  display: ${layout === 'horizontal' ? 'flex' : layout === 'inline' ? 'flex' : 'block'};
  flex-direction: ${layout === 'horizontal' ? 'row' : 'column'};
  align-items: ${layout === 'horizontal' ? 'flex-end' : 'stretch'};
  gap: ${theme.spacing[size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md']};
  
  ${layout === 'inline' && css`
    flex-wrap: wrap;
    align-items: center;
  `}
`;

/**
 * Form field container styles
 */
export const formFieldContainerStyles = (theme: ThemeTokens, layout: string = 'vertical', size: string = 'md', hasError: boolean = false) => css`
  display: ${layout === 'horizontal' ? 'flex' : 'block'};
  flex-direction: ${layout === 'horizontal' ? 'row' : 'column'};
  align-items: ${layout === 'horizontal' ? 'center' : 'stretch'};
  gap: ${theme.spacing.sm};
  flex: ${layout === 'horizontal' ? '1' : 'auto'};
  
  ${layout === 'inline' && css`
    display: inline-flex;
    align-items: center;
    min-width: 200px;
  `}
`;

/**
 * Form field label styles
 */
export const formFieldLabelStyles = (theme: ThemeTokens, size: string = 'md', required: boolean = false) => css`
  font-size: ${theme.typography.fontSize[size === 'sm' ? 'xs' : size === 'lg' ? 'base' : 'sm']};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${size === 'inline' ? '0' : theme.spacing.xs};
  display: ${size === 'inline' ? 'inline' : 'block'};
  
  ${required && css`
    &::after {
      content: ' *';
      color: ${theme.colors.semantic.error};
    }
  `}
`;

/**
 * Form field input styles
 */
export const formFieldInputStyles = (theme: ThemeTokens, size: string = 'md', hasError: boolean = false, disabled: boolean = false) => css`
  width: 100%;
  padding: ${size === 'sm' ? theme.spacing.xs : size === 'lg' ? theme.spacing.md : theme.spacing.sm} ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${disabled ? theme.colors.background.tertiary : theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize[size as keyof typeof theme.typography.fontSize]};
  transition: all 0.2s ease;
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
  
  &:focus {
    outline: none;
    border-color: ${hasError ? theme.colors.semantic.error : theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${hasError ? theme.colors.semantic.error : theme.colors.brand[500]}20;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  ${size === 'sm' && css`
    height: 32px;
  `}
  
  ${size === 'md' && css`
    height: 40px;
  `}
  
  ${size === 'lg' && css`
    height: 48px;
  `}
`;

/**
 * Form field textarea styles
 */
export const formFieldTextareaStyles = (theme: ThemeTokens, size: string = 'md', hasError: boolean = false, disabled: boolean = false) => css`
  ${formFieldInputStyles(theme, size, hasError, disabled)};
  min-height: ${size === 'sm' ? '80px' : size === 'lg' ? '120px' : '100px'};
  resize: vertical;
  font-family: inherit;
`;

/**
 * Form field select styles
 */
export const formFieldSelectStyles = (theme: ThemeTokens, size: string = 'md', hasError: boolean = false, disabled: boolean = false) => css`
  ${formFieldInputStyles(theme, size, hasError, disabled)};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right ${theme.spacing.sm} center;
  padding-right: ${theme.spacing.lg};
`;

/**
 * Form field checkbox styles
 */
export const formFieldCheckboxStyles = (theme: ThemeTokens, size: string = 'md', hasError: boolean = false) => css`
  width: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  height: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.background.primary};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:checked {
    background: ${theme.colors.brand[500]};
    border-color: ${theme.colors.brand[500]};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[500]}20;
  }
`;

/**
 * Form field radio styles
 */
export const formFieldRadioStyles = (theme: ThemeTokens, size: string = 'md', hasError: boolean = false) => css`
  width: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  height: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
  border-radius: 50%;
  background: ${theme.colors.background.primary};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:checked {
    background: ${theme.colors.brand[500]};
    border-color: ${theme.colors.brand[500]};
    
    &::after {
      content: '';
      width: ${size === 'sm' ? '6px' : size === 'lg' ? '10px' : '8px'};
      height: ${size === 'sm' ? '6px' : size === 'lg' ? '10px' : '8px'};
      border-radius: 50%;
      background: white;
      position: relative;
      display: block;
      margin: 2px auto;
    }
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[500]}20;
  }
`;

/**
 * Form field error styles
 */
export const formFieldErrorStyles = (theme: ThemeTokens, size: string = 'md') => css`
  color: ${theme.colors.semantic.error};
  font-size: ${theme.typography.fontSize[size === 'sm' ? 'xs' : size === 'lg' ? 'sm' : 'xs']};
  font-weight: ${theme.typography.fontWeight.medium};
  margin-top: ${theme.spacing.xs};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

/**
 * Form field help text styles
 */
export const formFieldHelpTextStyles = (theme: ThemeTokens, size: string = 'md') => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize[size === 'sm' ? 'xs' : size === 'lg' ? 'sm' : 'xs']};
  margin-top: ${theme.spacing.xs};
`;

/**
 * Form actions container styles
 */
export const formActionsContainerStyles = (theme: ThemeTokens, layout: string = 'vertical') => css`
  display: flex;
  gap: ${theme.spacing.md};
  justify-content: ${layout === 'horizontal' ? 'flex-end' : 'flex-start'};
  margin-top: ${theme.spacing.lg};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

/**
 * Form action button styles
 */
export const formActionStyles = (theme: ThemeTokens, variant: string = 'primary', size: string = 'md', disabled: boolean = false, loading: boolean = false) => css`
  padding: ${size === 'sm' ? theme.spacing.xs : size === 'lg' ? theme.spacing.md : theme.spacing.sm} ${theme.spacing.lg};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize[size as keyof typeof theme.typography.fontSize]};
  font-weight: ${theme.typography.fontWeight.medium};
  border: ${theme.border.sm} solid;
  cursor: ${disabled || loading ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  position: relative;
  
  ${variant === 'primary' && css`
    background: ${disabled ? theme.colors.text.tertiary : theme.colors.brand[500]};
    border-color: ${disabled ? theme.colors.text.tertiary : theme.colors.brand[500]};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
    }
  `}
  
  ${variant === 'secondary' && css`
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.medium};
    color: ${theme.colors.text.primary};
    
    &:hover:not([disabled]) {
      background: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.border.dark};
    }
  `}
  
  ${variant === 'danger' && css`
    background: ${disabled ? theme.colors.text.tertiary : theme.colors.semantic.error};
    border-color: ${disabled ? theme.colors.text.tertiary : theme.colors.semantic.error};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${theme.colors.semantic.error};
      border-color: ${theme.colors.semantic.error};
      opacity: 0.8;
    }
  `}
  
  ${variant === 'ghost' && css`
    background: transparent;
    border-color: transparent;
    color: ${theme.colors.text.secondary};
    
    &:hover:not([disabled]) {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  `}
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[500]}40;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  ${loading && css`
    color: transparent;
    
    &::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid currentColor;
      border-radius: 50%;
      border-top-color: transparent;
      animation: spin 1s linear infinite;
      top: 50%;
      left: 50%;
      margin-left: -8px;
      margin-top: -8px;
    }
    
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `}
`;
