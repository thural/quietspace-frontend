/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { getSpacing, getColor, getBorderWidth, getRadius, getShadow, getTypography, getBreakpoint } from '../../../utils';

/**
 * Form container styles
 */
export const formContainerStyles = (theme: any, layout: string = 'vertical', size: string = 'md') => css`
  display: ${layout === 'horizontal' ? 'flex' : layout === 'inline' ? 'flex' : 'block'};
  flex-direction: ${layout === 'horizontal' ? 'row' : 'column'};
  align-items: ${layout === 'horizontal' ? 'flex-end' : 'stretch'};
  gap: ${getSpacing(theme, size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md')};
  
  ${layout === 'inline' && css`
    flex-wrap: wrap;
    align-items: center;
  `}
`;

/**
 * Form field container styles
 */
export const formFieldContainerStyles = (theme: any, layout: string = 'vertical', size: string = 'md', hasError: boolean = false) => css`
  display: ${layout === 'horizontal' ? 'flex' : 'block'};
  flex-direction: ${layout === 'horizontal' ? 'row' : 'column'};
  align-items: ${layout === 'horizontal' ? 'center' : 'stretch'};
  gap: ${getSpacing(theme, 'sm')};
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
export const formFieldLabelStyles = (theme: any, size: string = 'md', required: boolean = false) => css`
  font-size: ${getTypography(theme, `fontSize.${size === 'sm' ? 'xs' : size === 'lg' ? 'md' : 'sm'}`)};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  color: ${getColor(theme, 'text.primary')};
  margin-bottom: ${size === 'inline' ? '0' : getSpacing(theme, 'xs')};
  display: ${size === 'inline' ? 'inline' : 'block'};
  
  ${required && css`
    &::after {
      content: ' *';
      color: ${getColor(theme, 'semantic.error')};
    }
  `}
`;

/**
 * Form field input styles
 */
export const formFieldInputStyles = (theme: any, size: string = 'md', hasError: boolean = false, disabled: boolean = false) => css`
  width: 100%;
  padding: ${size === 'sm' ? getSpacing(theme, 'xs') : size === 'lg' ? getSpacing(theme, 'md') : getSpacing(theme, 'sm')} ${getSpacing(theme, 'sm')};
  border: ${getBorderWidth(theme, 'sm')} solid ${hasError ? getColor(theme, 'semantic.error') : getColor(theme, 'border.medium')};
  border-radius: ${getRadius(theme, 'md')};
  background: ${disabled ? getColor(theme, 'background.tertiary') : getColor(theme, 'background.primary')};
  color: ${getColor(theme, 'text.primary')};
  font-size: ${getTypography(theme, `fontSize.${size}`)};
  transition: all 0.2s ease;
  
  &::placeholder {
    color: ${getColor(theme, 'text.tertiary')};
  }
  
  &:focus {
    outline: none;
    border-color: ${hasError ? getColor(theme, 'semantic.error') : getColor(theme, 'primary.default')};
    box-shadow: 0 0 0 2px ${hasError ? getColor(theme, 'semantic.error') : getColor(theme, 'primary.default')}20;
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
export const formFieldTextareaStyles = (theme: any, size: string = 'md', hasError: boolean = false, disabled: boolean = false) => css`
  ${formFieldInputStyles(theme, size, hasError, disabled)};
  min-height: ${size === 'sm' ? '80px' : size === 'lg' ? '120px' : '100px'};
  resize: vertical;
  font-family: inherit;
`;

/**
 * Form field select styles
 */
export const formFieldSelectStyles = (theme: any, size: string = 'md', hasError: boolean = false, disabled: boolean = false) => css`
  ${formFieldInputStyles(theme, size, hasError, disabled)};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right ${getSpacing(theme, 'sm')} center;
  padding-right: ${getSpacing(theme, 'lg')};
`;

/**
 * Form field checkbox styles
 */
export const formFieldCheckboxStyles = (theme: any, size: string = 'md', hasError: boolean = false) => css`
  width: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  height: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  border: ${getBorderWidth(theme, 'sm')} solid ${hasError ? getColor(theme, 'semantic.error') : getColor(theme, 'border.medium')};
  border-radius: ${getRadius(theme, 'xs')};
  background: ${getColor(theme, 'background.primary')};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:checked {
    background: ${getColor(theme, 'primary.default')};
    border-color: ${getColor(theme, 'primary.default')};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${getColor(theme, 'primary.default')}20;
  }
`;

/**
 * Form field radio styles
 */
export const formFieldRadioStyles = (theme: any, size: string = 'md', hasError: boolean = false) => css`
  width: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  height: ${size === 'sm' ? '16px' : size === 'lg' ? '24px' : '20px'};
  border: ${getBorderWidth(theme, 'sm')} solid ${hasError ? getColor(theme, 'semantic.error') : getColor(theme, 'border.medium')};
  border-radius: 50%;
  background: ${getColor(theme, 'background.primary')};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:checked {
    background: ${getColor(theme, 'primary.default')};
    border-color: ${getColor(theme, 'primary.default')};
    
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
    box-shadow: 0 0 0 2px ${getColor(theme, 'primary.default')}20;
  }
`;

/**
 * Form field error styles
 */
export const formFieldErrorStyles = (theme: any, size: string = 'md') => css`
  color: ${getColor(theme, 'semantic.error')};
  font-size: ${getTypography(theme, `fontSize.${size === 'sm' ? 'xs' : size === 'lg' ? 'sm' : 'xs'}`)};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  margin-top: ${getSpacing(theme, 'xs')};
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'xs')};
`;

/**
 * Form field help text styles
 */
export const formFieldHelpTextStyles = (theme: any, size: string = 'md') => css`
  color: ${getColor(theme, 'text.secondary')};
  font-size: ${getTypography(theme, `fontSize.${size === 'sm' ? 'xs' : size === 'lg' ? 'sm' : 'xs'}`)};
  margin-top: ${getSpacing(theme, 'xs')};
`;

/**
 * Form actions container styles
 */
export const formActionsContainerStyles = (theme: any, layout: string = 'vertical') => css`
  display: flex;
  gap: ${getSpacing(theme, 'md')};
  justify-content: ${layout === 'horizontal' ? 'flex-end' : 'flex-start'};
  margin-top: ${getSpacing(theme, 'lg')};
  
  @media (max-width: ${getBreakpoint(theme, 'sm')}) {
    flex-direction: column;
  }
`;

/**
 * Form action button styles
 */
export const formActionStyles = (theme: any, variant: string = 'primary', size: string = 'md', disabled: boolean = false, loading: boolean = false) => css`
  padding: ${size === 'sm' ? getSpacing(theme, 'xs') : size === 'lg' ? getSpacing(theme, 'md') : getSpacing(theme, 'sm')} ${getSpacing(theme, 'lg')};
  border-radius: ${getRadius(theme, 'md')};
  font-size: ${getTypography(theme, `fontSize.${size}`)};
  font-weight: ${getTypography(theme, 'fontWeight.medium')};
  border: ${getBorderWidth(theme, 'sm')} solid;
  cursor: ${disabled || loading ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: ${getSpacing(theme, 'xs')};
  position: relative;
  
  ${variant === 'primary' && css`
    background: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'primary.default')};
    border-color: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'primary.default')};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'primary.dark')};
      border-color: ${getColor(theme, 'primary.dark')};
    }
  `}
  
  ${variant === 'secondary' && css`
    background: ${getColor(theme, 'background.secondary')};
    border-color: ${getColor(theme, 'border.medium')};
    color: ${getColor(theme, 'text.primary')};
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'background.tertiary')};
      border-color: ${getColor(theme, 'border.dark')};
    }
  `}
  
  ${variant === 'danger' && css`
    background: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'semantic.error')};
    border-color: ${disabled ? getColor(theme, 'text.tertiary') : getColor(theme, 'semantic.error')};
    color: white;
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'semantic.errorDark')};
      border-color: ${getColor(theme, 'semantic.errorDark')};
    }
  `}
  
  ${variant === 'ghost' && css`
    background: transparent;
    border-color: transparent;
    color: ${getColor(theme, 'text.secondary')};
    
    &:hover:not([disabled]) {
      background: ${getColor(theme, 'background.secondary')};
      color: ${getColor(theme, 'text.primary')};
    }
  `}
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${getColor(theme, 'primary.default')}40;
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
