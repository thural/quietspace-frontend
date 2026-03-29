import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { CheckBoxVariant } from './CheckBox.composed';
import { mapComponentSizeToFontSize } from '../../utils';

/**
 * Creates container styles for composed CheckBox
 */
export const createComposedCheckBoxContainerStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  disabled: boolean = false,
  hasError: boolean = false,
  isFocused: boolean = false
): string => css`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  opacity: ${disabled ? 0.6 : 1};
  transition: all 0.2s ease;
  padding: ${theme.spacing.sm} 0;
  
  &:focus {
    outline: 2px solid ${hasError ? theme.colors.semantic.error : theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates input wrapper styles for composed CheckBox
 */
export const createComposedCheckBoxInputWrapperStyles = (
  theme: ThemeTokens,
  variant: CheckBoxVariant = 'default',
  size: ComponentSize = 'md',
  disabled: boolean = false,
  hasError: boolean = false
): string => css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${size === 'xs' ? theme.spacing.lg : size === 'sm' ? theme.spacing.xl : size === 'md' ? theme.spacing.xl : size === 'lg' ? theme.spacing.xl : theme.spacing.xl};
  height: ${size === 'xs' ? theme.spacing.lg : size === 'sm' ? theme.spacing.xl : size === 'md' ? theme.spacing.xl : size === 'lg' ? theme.spacing.xl : theme.spacing.xl};
  border: ${getVariantBorderStyles(theme, variant, hasError)};
  background: ${getVariantBackgroundStyles(theme, variant)};
  border-radius: ${theme.radius.md};
  transition: all 0.2s ease;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
`;

/**
 * Creates checkmark styles for composed CheckBox
 */
export const createComposedCheckBoxCheckmarkStyles = (
  theme: ThemeTokens,
  variant: CheckBoxVariant = 'default',
  disabled: boolean = false,
  isChecked: boolean = false,
  isIndeterminate: boolean = false
): string => css`
  width: ${theme.spacing.sm};
  height: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  border: 2px solid ${getCheckmarkBorderColor(theme, variant, isChecked, isIndeterminate)};
  background: ${getCheckmarkBackgroundStyles(theme, variant, isChecked, isIndeterminate)};
  transition: all 0.2s ease;
  position: relative;
  
  ${isChecked && css`
    background: ${theme.colors.brand[500]};
    border-color: ${theme.colors.brand[500]};
  `}
  
  ${isIndeterminate && css`
    background: transparent;
    border-color: ${theme.colors.brand[500]};
    
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: ${theme.spacing.xs};
      height: 2px;
      background: ${theme.colors.brand[500]};
    }
  `}
`;

/**
 * Creates label styles for composed CheckBox
 */
export const createComposedCheckBoxLabelStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md',
  disabled: boolean = false
): string => css`
  margin-left: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize[mapComponentSizeToFontSize(size)]};
  color: ${disabled ? theme.colors.text.secondary : theme.colors.text.primary};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  user-select: none;
  transition: color 0.2s ease;
`;

/**
 * Creates loading overlay styles for composed CheckBox
 */
export const createComposedCheckBoxLoadingOverlayStyles = (
  theme: ThemeTokens
): string => css`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${theme.radius.md};
`;

/**
 * Creates loading spinner styles for composed CheckBox
 */
export const createComposedCheckBoxLoadingSpinnerStyles = (
  theme: ThemeTokens
): string => css`
  width: ${theme.spacing.md};
  height: ${theme.spacing.md};
  border: 2px solid ${theme.colors.border.light};
  border-top: 2px solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: ${spinKeyframes} 1s linear infinite;
`;

const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Helper function to get variant border styles
 */
function getVariantBorderStyles(
  theme: ThemeTokens,
  variant: CheckBoxVariant,
  hasError: boolean
): string {
  if (hasError) {
    return `2px solid ${theme.colors.semantic.error}`;
  }

  switch (variant) {
    case 'filled':
      return `2px solid ${theme.colors.brand[500]}`;
    case 'outlined':
      return `2px solid ${theme.colors.border.medium}`;
    case 'minimal':
      return `2px solid ${theme.colors.border.light}`;
    default:
      return `2px solid ${theme.colors.border.medium}`;
  }
}

/**
 * Helper function to get variant background styles
 */
function getVariantBackgroundStyles(
  theme: ThemeTokens,
  variant: CheckBoxVariant
): string {
  switch (variant) {
    case 'filled':
      return theme.colors.background.secondary;
    case 'outlined':
      return theme.colors.background.primary;
    case 'minimal':
      return 'transparent';
    default:
      return theme.colors.background.primary;
  }
}

/**
 * Helper function to get checkmark border color
 */
function getCheckmarkBorderColor(
  theme: ThemeTokens,
  variant: CheckBoxVariant,
  isChecked: boolean,
  isIndeterminate: boolean
): string {
  if (isChecked || isIndeterminate) {
    return theme.colors.brand[500];
  }

  switch (variant) {
    case 'filled':
      return theme.colors.border.medium;
    case 'outlined':
      return theme.colors.border.medium;
    case 'minimal':
      return theme.colors.border.light;
    default:
      return theme.colors.border.medium;
  }
}

/**
 * Helper function to get checkmark background styles
 */
function getCheckmarkBackgroundStyles(
  theme: ThemeTokens,
  variant: CheckBoxVariant,
  isChecked: boolean,
  isIndeterminate: boolean
): string {
  if (isChecked || isIndeterminate) {
    return theme.colors.brand[500];
  }

  switch (variant) {
    case 'filled':
      return theme.colors.background.secondary;
    case 'outlined':
      return theme.colors.background.primary;
    case 'minimal':
      return 'transparent';
    default:
      return theme.colors.background.primary;
  }
}
