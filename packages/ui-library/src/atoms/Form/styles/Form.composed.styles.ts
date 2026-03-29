/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';

/**
 * Creates styles for the composed form container
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Component size
 * @returns {string} CSS string for form container styling
 */
export const createComposedFormContainerStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md'
): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing?.md || '16px'};
`;

/**
 * Creates styles for the form actions container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions container styling
 */
export const createComposedFormActionsStyles = (
  theme: ThemeTokens
): string => css`
  display: flex;
  justify-content: flex-end;
  margin-top: ${theme.spacing?.lg || '24px'};
`;

/**
 * Creates styles for form field wrapper
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Component size
 * @returns {string} CSS string for field wrapper styling
 */
export const createComposedFormFieldWrapperStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md'
): string => css`
  position: relative;
`;

/**
 * Creates styles for form validation states
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether field has error
 * @returns {string} CSS string for validation styling
 */
export const createComposedFormValidationStyles = (
  theme: ThemeTokens,
  hasError: boolean = false
): string => css`
  ${hasError && css`
    border-color: ${theme.colors?.semantic?.error || '#dc3545'};
    box-shadow: 0 0 0 2px ${theme.colors?.semantic?.error}20 || 'rgba(220, 53, 69, 0.2)';
  `}
`;

/**
 * Creates styles for form disabled state
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} disabled - Whether form is disabled
 * @returns {string} CSS string for disabled styling
 */
export const createComposedFormDisabledStyles = (
  theme: ThemeTokens,
  disabled: boolean = false
): string => css`
  ${disabled && css`
    opacity: 0.6;
    pointer-events: none;
  `}
`;

/**
 * Creates styles for form loading state
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} loading - Whether form is loading
 * @returns {string} CSS string for loading styling
 */
export const createComposedFormLoadingStyles = (
  theme: ThemeTokens,
  loading: boolean = false
): string => css`
  ${loading && css`
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: ${theme.colors?.neutral?.[50] || 'rgba(255, 255, 255, 0.7)'};
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }
  `}
`;

/**
 * Creates styles for form responsive behavior
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createComposedFormResponsiveStyles = (
  theme: ThemeTokens
): string => css`
  @media (max-width: ${theme.breakpoints?.sm || '640px'}) {
    gap: ${theme.spacing?.sm || '8px'};
    
    .form-actions {
      flex-direction: column;
      gap: ${theme.spacing?.sm || '8px'};
    }
  }
  
  @media (max-width: ${theme.breakpoints?.xs || '480px'}) {
    gap: ${theme.spacing?.xs || '4px'};
  }
`;
