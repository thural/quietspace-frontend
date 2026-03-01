/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';

/**
 * Creates styles for select container
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Component size
 * @param {boolean} disabled - Whether select is disabled
 * @param {boolean} hasError - Whether select has error
 * @param {boolean} isOpen - Whether dropdown is open
 * @returns {string} CSS string for container styling
 */
export const createComposedSelectContainerStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  disabled: boolean = false,
  hasError: boolean = false,
  isOpen: boolean = false
): string => css`
  position: relative;
  width: 100%;
  opacity: ${disabled ? 0.6 : 1};
  pointer-events: ${disabled ? 'none' : 'auto'};
`;

/**
 * Creates styles for select dropdown
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOpen - Whether dropdown is open
 * @returns {string} CSS string for dropdown styling
 */
export const createComposedSelectDropdownStyles = (
  theme: ThemeTokens,
  isOpen: boolean = false
): string => css`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: ${theme.colors?.background?.primary || '#ffffff'};
  border: 1px solid ${theme.colors?.border?.light || '#e0e0e0'};
  border-radius: ${theme.radius?.md || '8px'};
  box-shadow: ${theme.shadows?.md || '0 4px 6px rgba(0, 0, 0, 0.1)'};
  max-height: 200px;
  overflow-y: auto;
  display: ${isOpen ? 'block' : 'none'};
`;

/**
 * Creates styles for select option
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} disabled - Whether option is disabled
 * @param {boolean} isSelected - Whether option is selected
 * @returns {string} CSS string for option styling
 */
export const createComposedSelectOptionStyles = (
  theme: ThemeTokens,
  disabled: boolean = false,
  isSelected: boolean = false
): string => css`
  padding: ${theme.spacing?.sm || '8px'} ${theme.spacing?.md || '16px'};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  background-color: ${isSelected ? theme.colors?.brand?.[100] || '#e3f2fd' : 'transparent'};
  color: ${disabled ? theme.colors?.neutral?.[400] || '#999' : theme.colors?.text?.primary || '#333'};
  transition: 'all 0.2s ease';

  &:hover {
    background-color: ${disabled ? 'transparent' : theme.colors?.brand?.[50] || '#f3f8ff'};
  }

  &:focus {
    outline: 2px solid ${theme.colors?.brand?.[500] || '#2196f3'};
    outline-offset: 2px;
  }
`;

/**
 * Creates styles for select trigger
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} disabled - Whether select is disabled
 * @param {boolean} hasError - Whether select has error
 * @returns {string} CSS string for trigger styling
 */
export const createComposedSelectTriggerStyles = (
  theme: ThemeTokens,
  disabled: boolean = false,
  hasError: boolean = false
): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: ${theme.spacing?.sm || '8px'} ${theme.spacing?.md || '16px'};
  border: 1px solid ${hasError ? theme.colors?.semantic?.error || '#dc3545' : theme.colors?.border?.light || '#e0e0e0'};
  border-radius: ${theme.radius?.md || '8px'};
  background-color: ${theme.colors?.background?.primary || '#ffffff'};
  color: ${theme.colors?.text?.primary || '#333'};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: 'all 0.2s ease';

  &:hover {
    border-color: ${disabled ? theme.colors?.border?.light || '#e0e0e0' : theme.colors?.brand?.[500] || '#2196f3'};
  }

  &:focus {
    outline: 2px solid ${theme.colors?.brand?.[500] || '#2196f3'};
    outline-offset: 2px;
  }
`;

/**
 * Creates styles for select value
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for value styling
 */
export const createComposedSelectValueStyles = (
  theme: ThemeTokens
): string => css`
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

/**
 * Creates styles for select arrow
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isOpen - Whether dropdown is open
 * @returns {string} CSS string for arrow styling
 */
export const createComposedSelectArrowStyles = (
  theme: ThemeTokens,
  isOpen: boolean = false
): string => css`
  margin-left: ${theme.spacing?.sm || '8px'};
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 4px solid ${theme.colors?.text?.secondary || '#666'};
  transition: 'transform 0.2s ease';
  transform: ${isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

/**
 * Creates styles for select helper text
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} hasError - Whether select has error
 * @returns {string} CSS string for helper text styling
 */
export const createComposedSelectHelperTextStyles = (
  theme: ThemeTokens,
  hasError: boolean = false
): string => css`
  margin-top: ${theme.spacing?.xs || '4px'};
  font-size: ${theme.typography?.fontSize?.sm || '14px'};
  color: ${hasError ? theme.colors?.semantic?.error || '#dc3545' : theme.colors?.text?.secondary || '#666'};
`;
