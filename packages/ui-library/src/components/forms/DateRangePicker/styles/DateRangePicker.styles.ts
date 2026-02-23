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
export const createDateRangePickerContainerStyles = (theme: ThemeTokens, className?: string): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
  ${className}
`;

/**
 * Creates date input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether input has error
 * @param {boolean} disabled - Whether input is disabled
 * @returns {string} CSS string for input styling
 */
export const createDateRangePickerInputStyles = (theme: ThemeTokens, hasError: boolean = false, disabled: boolean = false): string => css`
  padding: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  background: ${disabled ? theme.colors.background.tertiary : theme.colors.background.primary};
  color: ${disabled ? theme.colors.text.tertiary : theme.colors.text.primary};
  cursor: ${disabled ? 'not-allowed' : 'default'};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand?.['500'] || '#007bff'};
    box-shadow: 0 0 0 2px ${theme.colors.brand?.['100'] || '#e3f2fd'};
  }
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
`;

/**
 * Creates preset buttons container styles
 */
export const createDateRangePickerPresetsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates preset button styles
 */
export const createDateRangePickerPresetButtonStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  background: ${theme.colors.background.secondary};
  color: ${theme.colors.text.secondary};
  border: 1px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.md};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.border.medium};
  }
  
  &:active {
    transform: translateY(1px);
  }
`;

/**
 * Creates date inputs container styles
 */
export const createDateRangePickerInputsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  
  @media (min-width: ${theme.breakpoints.sm}) {
    flex-direction: row;
  }
`;

/**
 * Creates label styles
 */
export const createDateRangePickerLabelStyles = (theme: ThemeTokens): string => css`
  display: block;
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeights.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates error message styles
 */
export const createDateRangePickerErrorStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.semantic.error};
`;

/**
 * Creates date range summary styles
 */
export const createDateRangePickerSummaryStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates margin left styles
 */
export const createMarginLeftStyles = (theme: ThemeTokens): string => css`
  margin-left: ${theme.spacing.xs};
`;

/**
 * Creates flex container styles for date inputs
 */
export const createFlexContainerStyles = (theme: ThemeTokens): string => css`
  flex: 1;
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
