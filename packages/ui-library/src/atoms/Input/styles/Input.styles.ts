/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';
import type { IInputStyleConfig, InputVariant } from '../interfaces';

/**
 * Type for CSS class names (string return type from @emotion/css)
 */
type CSSClassName = string;

/**
 * Creates base input styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for base input styling
 */
export const createBaseInputStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
  font-weight: ${theme.typography.fontWeight.normal};
  line-height: 1.5;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  outline: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${theme.colors.background.tertiary};
  }
  
  &:focus:not(:disabled) {
    outline: none;
  }
  
  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
`;

/**
 * Creates variant-specific input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {InputVariant} variant - Input variant
 * @returns {string} CSS string for variant styling
 */
export const createVariantStyles = (theme: ThemeTokens, variant?: InputVariant): string => {
  const variantStyles: Record<InputVariant, string> = {
    default: css`
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      
      &:hover:not(:disabled) {
        border-color: ${theme.colors.border.dark};
      }
      
      &:focus:not(:disabled) {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
      }
    `,

    outlined: css`
      border: 2px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      background: transparent;
      color: ${theme.colors.text.primary};
      
      &:hover:not(:disabled) {
        border-color: ${theme.colors.border.dark};
        background: ${theme.colors.background.secondary};
      }
      
      &:focus:not(:disabled) {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
      }
    `,
    filled: css`
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      
      &:hover:not(:disabled) {
        border-color: ${theme.colors.border.dark};
        background: ${theme.colors.background.tertiary};
      }
      
      &:focus:not(:disabled) {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
      }
    `,
    underlined: css`
      border: none;
      border-bottom: 2px solid ${theme.colors.border.medium};
      border-radius: 0;
      background: transparent;
      color: ${theme.colors.text.primary};
      
      &:hover:not(:disabled) {
        border-bottom-color: ${theme.colors.border.dark};
      }
      
      &:focus:not(:disabled) {
        border-bottom-color: ${theme.colors.brand[500]};
        box-shadow: 0 -2px 0 ${theme.colors.brand[200]};
      }
    `
  };

  return variantStyles[variant || 'default'];
};

/**
 * Creates size-specific input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Input size
 * @param {boolean} multiline - Whether input is multiline
 * @returns {string} CSS string for size styling
 */
export const createSizeStyles = (
  theme: ThemeTokens,
  size?: ComponentSize,
  multiline?: boolean
): string => {
  const paddingMap = {
    xs: `${theme.spacing.xs} ${theme.spacing.sm}`,
    sm: `${theme.spacing.sm} ${theme.spacing.md}`,
    md: `${theme.spacing.md} ${theme.spacing.lg}`,
    lg: `${theme.spacing.lg} ${theme.spacing.xl}`,
    xl: `${theme.spacing.xl} ${theme.spacing.xxl}`
  };

  const fontSizeMap = {
    xs: theme.typography.fontSize.xs,
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg,
    xl: theme.typography.fontSize.xl
  };

  const minHeightMap = {
    xs: '1.5rem',
    sm: '2rem',
    md: '2.5rem',
    lg: '3rem',
    xl: '3.5rem'
  };

  return css`
    padding: ${paddingMap[size || 'md'] || paddingMap.md};
    font-size: ${fontSizeMap[size || 'md'] || fontSizeMap.md};
    ${multiline ? css`
      min-height: ${minHeightMap[size || 'md'] || minHeightMap.md};
      resize: vertical;
    ` : css`
      height: ${minHeightMap[size || 'md'] || minHeightMap.md};
    `}
  `;
};

/**
 * Creates state-specific input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IInputStyleConfig} config - Style configuration
 * @returns {string} CSS string for state styling
 */
export const createStateStyles = (theme: ThemeTokens, config: IInputStyleConfig): string => {
  const { error, disabled, focused } = config;
  const styles: string[] = [];

  if (error) {
    styles.push(css`
      border-color: ${theme.colors.semantic.error} !important;
      box-shadow: 0 0 0 3px ${theme.colors.semantic.error}20 !important;
    `);
  }

  if (focused && !error) {
    styles.push(css`
      border-color: ${theme.colors.brand[500]};
      box-shadow: 0 0 0 3px ${theme.colors.brand[200]};
    `);
  }

  return styles.join(' ');
};

/**
 * Creates container-specific input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IInputStyleConfig} config - Style configuration
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens, config: IInputStyleConfig): string => {
  const { fullWidth } = config;

  return css`
    display: flex;
    flex-direction: column;
    ${fullWidth ? css`width: 100%;` : css`width: fit-content;`}
  `;
};

/**
 * Creates comprehensive input styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Input size
 * @param {IInputStyleConfig} config - Style configuration
 * @returns {string} Complete CSS string for input styling
 */
export const createInputStyles = (
  theme: ThemeTokens,
  size?: ComponentSize,
  config?: IInputStyleConfig
): string => {
  const {
    variant,
    error,
    disabled,
    focused,
    multiline,
    container
  } = config || {};

  if (container) {
    return css`
      ${createContainerStyles(theme, config || {})};
    `;
  }

  return css`
    ${createBaseInputStyles(theme)};
    ${createVariantStyles(theme, variant)};
    ${createSizeStyles(theme, size, multiline)};
    ${createStateStyles(theme, config || {})};
  `;
};
