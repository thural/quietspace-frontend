/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { DateRangePickerVariant } from './DateRangePicker.composed';

/**
 * Creates styles for the composed date range picker container
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Component size
 * @param {boolean} disabled - Disabled state
 * @returns {string} CSS string for container styling
 */
export const createComposedDateRangePickerContainerStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  disabled: boolean = false
): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing?.md || '16px'};
  opacity: ${disabled ? 0.6 : 1};
  pointer-events: ${disabled ? 'none' : 'auto'};
  transition: 'opacity 0.2s ease';
`;

/**
 * Creates styles for the header section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createComposedDateRangePickerHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing?.sm || '8px'};
`;

/**
 * Creates styles for the preset buttons container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for presets container styling
 */
export const createComposedDateRangePickerPresetsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing?.sm || '8px'};
  flex-wrap: wrap;
`;

/**
 * Creates styles for the date inputs container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for date inputs styling
 */
export const createComposedDateRangePickerDateInputsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing?.md || '16px'};
  flex-wrap: wrap;
`;

/**
 * Creates styles for the date input group
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for date input group styling
 */
export const createComposedDateRangePickerDateInputGroupStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing?.xs || '4px'};
  flex: 1;
  min-width: 200px;
`;

/**
 * Creates styles for the date input label
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for date input label styling
 */
export const createComposedDateRangePickerDateInputLabelStyles = (theme: ThemeTokens): string => css`
  display: block;
  font-size: ${theme.typography?.fontSize?.sm || '14px'};
  font-weight: ${theme.typography?.fontWeight?.medium || '500'};
  color: ${theme.colors?.text?.secondary || '#666'};
  margin-bottom: ${theme.spacing?.xs || '4px'};
`;

/**
 * Creates styles for the calendar container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for calendar container styling
 */
export const createComposedDateRangePickerCalendarStyles = (theme: ThemeTokens): string => css`
  position: relative;
  z-index: 10;
`;

/**
 * Creates styles for the action buttons container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions container styling
 */
export const createComposedDateRangePickerActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing?.sm || '8px'};
  margin-top: ${theme.spacing?.md || '16px'};
  padding-top: ${theme.spacing?.md || '16px'};
  border-top: 1px solid ${theme.colors?.border?.light || '#e0e0e0'};
`;

/**
 * Creates styles for the apply button
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Component size
 * @param {boolean} disabled - Disabled state
 * @returns {string} CSS string for apply button styling
 */
export const createComposedDateRangePickerApplyButtonStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  disabled: boolean = false
): string => css`
  background-color: ${disabled
    ? theme.colors?.neutral?.[100] || '#f5f5f5'
    : theme.colors?.brand?.[500] || '#2196f3'};
  color: ${disabled
    ? theme.colors?.semantic?.error || '#999'
    : '#ffffff'};
  border: 1px solid ${disabled
    ? theme.colors?.neutral?.[200] || '#e0e0e0'
    : theme.colors?.brand?.[500] || '#2196f3'};
  border-radius: ${theme.radius?.md || '6px'};
  padding: ${size === 'sm'
    ? `${theme.spacing?.sm || '8px'} ${theme.spacing?.md || '16px'}`
    : size === 'lg'
      ? `${theme.spacing?.md || '16px'} ${theme.spacing?.lg || '24px'}`
      : `${theme.spacing?.md || '16px'} ${theme.spacing?.lg || '24px'}`};
  font-size: ${theme.typography?.fontSize?.base || '16px'};
  font-weight: ${theme.typography?.fontWeight?.medium || '500'};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: 'all 0.2s ease';
  
  &:hover:not(:disabled) {
    background-color: ${theme.colors?.brand?.[600] || '#1976d2'};
    border-color: ${theme.colors?.brand?.[600] || '#1976d2'};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors?.brand?.[500] || '#2196f3'};
    outline-offset: 2px;
  }
`;

/**
 * Creates styles for the cancel button
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Component size
 * @returns {string} CSS string for cancel button styling
 */
export const createComposedDateRangePickerCancelButtonStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md'
): string => css`
  background-color: transparent;
  color: ${theme.colors?.semantic?.info || '#666'};
  border: 1px solid ${theme.colors?.neutral?.[400] || '#ccc'};
  border-radius: ${theme.radius?.md || '6px'};
  padding: ${size === 'sm'
    ? `${theme.spacing?.sm || '8px'} ${theme.spacing?.md || '16px'}`
    : size === 'lg'
      ? `${theme.spacing?.md || '16px'} ${theme.spacing?.lg || '24px'}`
      : `${theme.spacing?.md || '16px'} ${theme.spacing?.lg || '24px'}`};
  font-size: ${theme.typography?.fontSize?.base || '16px'};
  font-weight: ${theme.typography?.fontWeight?.medium || '500'};
  cursor: pointer;
  transition: 'all 0.2s ease';
  
  &:hover {
    background-color: ${theme.colors?.neutral?.[50] || '#f8f9fa'};
    border-color: ${theme.colors?.neutral?.[600] || '#999'};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors?.brand?.[500] || '#2196f3'};
    outline-offset: 2px;
  }
`;
