/**
 * DateRangePicker Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for DateRangePicker component following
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
 * Creates container styles for date range picker
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createDateRangePickerContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
`;

/**
 * Creates date input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether input has error
 * @returns {string} CSS string for input styling
 */
export const createDateRangePickerInputStyles = (theme: ThemeTokens, hasError: boolean = false): string => css`
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  background: ${theme.colors.background.primary};
  color: ${theme.colors.text.primary};
  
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
`;

// Legacy exports for backward compatibility
/** @deprecated Use createDateRangePickerContainerStyles instead */
export const DateRangePickerContainer = (theme: any) => css`
  display: flex;
  flex-direction: column;
  gap: ${theme?.spacing?.md || '12px'};
  padding: ${theme?.spacing?.md || '12px'};
  border: 1px solid ${theme?.colors?.border?.medium || '#ccc'};
  border-radius: ${theme?.radius?.md || '6px'};
  background: ${theme?.colors?.background?.primary || '#fff'};
`;

/** @deprecated Use createDateRangePickerInputStyles instead */
export const DateInputStyles = (theme: any, hasError: boolean = false) => css`
  padding: ${theme?.spacing?.sm || '8px'};
  border: 1px solid ${hasError ? theme?.colors?.semantic?.error : theme?.colors?.border?.medium};
  border-radius: ${theme?.radius?.sm || '4px'};
  font-size: ${theme?.typography?.fontSize?.base || '16px'};
  background: ${theme?.colors?.background?.primary || '#fff'};
  color: ${theme?.colors?.text?.primary || '#000'};
  &:focus { outline: none; border-color: ${theme?.colors?.brand?.[500] || '#007bff'}; }
  &:disabled { background: ${theme?.colors?.background?.tertiary || '#f5f5f5'}; }
`;
