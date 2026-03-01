/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IInputBoxStyleConfig } from '../interfaces/IInputBox';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for InputBox component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IInputBoxStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createInputBoxStyles = (theme: ThemeTokens, config: IInputBoxStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const variantStyles = {
    default: css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      &:hover {
        border-color: ${theme.colors.border.medium};
      }
      
      &:focus {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[100]};
      }
    `,
    filled: css`
      background: ${theme.colors.background.secondary};
      border: 1px solid transparent;
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.tertiary};
      }
      
      &:focus {
        background: ${theme.colors.background.primary};
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[100]};
      }
    `,
    outlined: css`
      background: transparent;
      border: 2px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      &:hover {
        border-color: ${theme.colors.border.dark};
      }
      
      &:focus {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[100]};
      }
    `,
    underlined: css`
      background: transparent;
      border: none;
      border-bottom: 2px solid ${theme.colors.border.medium};
      border-radius: 0;
      transition: all 0.2s ease;
      
      &:hover {
        border-bottom-color: ${theme.colors.border.dark};
      }
      
      &:focus {
        border-bottom-color: ${theme.colors.brand[500]};
        box-shadow: none;
      }
    `
  };

  const stateStyles = {
    success: css`
      border-color: ${theme.colors.semantic.success} !important;
      
      &:focus {
        box-shadow: 0 0 0 3px ${theme.colors.semantic.success}33 !important;
      }
    `,
    warning: css`
      border-color: ${theme.colors.semantic.warning} !important;
      
      &:focus {
        box-shadow: 0 0 0 3px ${theme.colors.semantic.warning}33 !important;
      }
    `,
    error: css`
      border-color: ${theme.colors.semantic.error} !important;
      
      &:focus {
        box-shadow: 0 0 0 3px ${theme.colors.semantic.error}33 !important;
      }
    `
  };

  return css`
    display: flex;
    align-items: center;
    width: 100%;
    padding: ${sizeMap[config.size || 'md']};
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    background: ${variantStyles[config.variant || 'default']};
    border: 1px solid ${theme.colors.border.light};
    border-radius: ${theme.radius.md};
    transition: all 0.2s ease;
    outline: none;
    
    ${config.disabled ? css`
      opacity: 0.6;
      cursor: not-allowed;
      background: ${theme.colors.background.secondary};
      
      &:hover {
        border-color: ${theme.colors.border.light};
      }
    ` : ''}
    
    ${config.readonly ? css`
      background: ${theme.colors.background.secondary};
      cursor: default;
    ` : ''}
    
    ${config.hasError ? stateStyles.error : ''}
    ${config.state === 'success' ? stateStyles.success : ''}
    ${config.state === 'warning' ? stateStyles.warning : ''}
    
    ${config.isFocused ? css`
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[100]};
    ` : ''}
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `;
};

/**
 * Creates styles for input container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createInputContainerStyles = (theme: ThemeTokens): string => css`
  position: relative;
  width: 100%;
`;

/**
 * Creates styles for input label
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createInputLabelStyles = (theme: ThemeTokens): string => css`
  display: block;
  margin-bottom: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
`;

/**
 * Creates styles for input field
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IInputBoxStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createInputFieldStyles = (theme: ThemeTokens, config: IInputBoxStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  return css`
    flex: 1;
    padding: ${sizeMap[config.size || 'md']};
    font-size: ${theme.typography.fontSize.base};
    color: ${theme.colors.text.primary};
    background: transparent;
    border: none;
    outline: none;
    
    ${config.showLeftSection ? css`
      padding-left: ${theme.spacing.sm};
    ` : ''}
    
    ${config.showRightSection ? css`
      padding-right: ${theme.spacing.sm};
    ` : ''}
    
    &::placeholder {
      color: ${theme.colors.text.tertiary};
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `;
};

/**
 * Creates styles for left section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createLeftSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  padding-right: ${theme.spacing.sm};
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates styles for right section
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createRightSectionStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  padding-left: ${theme.spacing.sm};
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates styles for clear button
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createClearButtonStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: transparent;
  border: none;
  border-radius: ${theme.radius.sm};
  color: ${theme.colors.text.tertiary};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.secondary};
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

/**
 * Creates styles for password toggle button
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createPasswordToggleStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: transparent;
  border: none;
  border-radius: ${theme.radius.sm};
  color: ${theme.colors.text.tertiary};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.secondary};
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

/**
 * Creates styles for helper text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createHelperTextStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary};
`;

/**
 * Creates styles for error text
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createErrorTextStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.semantic.error};
`;

/**
 * Creates styles for character count
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCharCountStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.text.tertiary};
  text-align: right;
`;

/**
 * Creates responsive styles for InputBox
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .input-box {
      font-size: ${theme.typography.fontSize.sm};
      padding: ${theme.spacing.sm};
    }
    
    .input-label {
      font-size: ${theme.typography.fontSize.xs};
    }
  }
`;
