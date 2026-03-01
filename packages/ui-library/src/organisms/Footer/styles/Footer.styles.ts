/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Creates base footer styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Footer variant
 * @param {ComponentSize} size - Footer size
 * @returns {string} CSS string for footer styling
 */
export const createFooterStyles = (
  theme: ThemeTokens,
  variant: ComponentVariant = 'default',
  size: ComponentSize = 'md'
): string => css`
  background-color: ${getFooterBackgroundColor(theme, variant)};
  color: ${getFooterTextColor(theme, variant)};
  border-top: 1px solid ${getFooterBorderColor(theme, variant)};
  padding: ${getFooterPadding(theme, size)};
  font-family: ${theme.typography.fontFamily.sans[0]};
  
  /* Size variations */
  ${size === 'xs' && css`
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.sm};
  `}
  
  ${size === 'sm' && css`
    padding: ${theme.spacing.lg} ${theme.spacing.xl};
    font-size: ${theme.typography.fontSize.base};
  `}
  
  ${size === 'lg' && css`
    padding: ${theme.spacing.xl} ${theme.spacing['2xl']};
    font-size: ${theme.typography.fontSize.lg};
  `}
  
  ${size === 'xl' && css`
    padding: ${theme.spacing['2xl'] ${theme.spacing['3xl']};
    font-size: ${theme.typography.fontSize.xl};
  `}
  
  /* Variant variations */
  ${variant === 'primary' && css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.background.transparent};
    border-color: ${theme.colors.brand[600]};
  `}
  
  ${variant === 'secondary' && css`
    background-color: ${theme.colors.neutral[800]};
    color: ${theme.colors.background.transparent};
    border-color: ${theme.colors.neutral[900]};
  `}
  
  ${variant === 'light' && css`
    background-color: ${theme.colors.neutral[50]};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.neutral[200]};
  `}
  
  ${variant === 'dark' && css`
    background-color: ${theme.colors.neutral[900]};
    color: ${theme.colors.background.transparent};
    border-color: ${theme.colors.neutral[700]};
  `}
`;

/**
 * Creates footer section styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Section size
 * @returns {string} CSS string for section styling
 */
export const createFooterSectionStyles = (
  theme: ThemeTokens,
  size: ComponentSize = 'md'
): string => css`
  margin-bottom: ${getFooterSectionMargin(theme, size)};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

/**
 * Creates footer link styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for link styling
 */
export const createFooterLinkStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.brand[500]};
  text-decoration: none;
  font-weight: ${theme.typography.fontWeight.medium};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
  
  &:hover {
    color: ${theme.colors.brand[600]};
    background-color: ${theme.colors.neutral[100]};
    transform: translateY(-1px);
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates responsive styles for footer
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg} ${theme.spacing.md};
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md} ${theme.spacing.sm};
    text-align: center;
  }
`;

/**
 * Gets footer background color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Footer variant
 * @returns {string} Background color value
 */
const getFooterBackgroundColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
  switch (variant) {
    case 'primary':
      return theme.colors.brand[500];
    case 'secondary':
      return theme.colors.neutral[800];
    case 'success':
      return theme.colors.semantic.success;
    case 'warning':
      return theme.colors.semantic.warning;
    case 'danger':
      return theme.colors.semantic.error;
    case 'info':
      return theme.colors.semantic.info;
    case 'light':
      return theme.colors.neutral[50];
    case 'dark':
      return theme.colors.neutral[900];
    default:
      return theme.colors.background.primary;
  }
};

/**
 * Gets footer text color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Footer variant
 * @returns {string} Text color value
 */
const getFooterTextColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
  switch (variant) {
    case 'primary':
    case 'secondary':
    case 'success':
    case 'warning':
    case 'danger':
    case 'info':
    case 'dark':
      return theme.colors.background.transparent;
    case 'light':
      return theme.colors.text.primary;
    default:
      return theme.colors.text.primary;
  }
};

/**
 * Gets footer border color based on variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Footer variant
 * @returns {string} Border color value
 */
const getFooterBorderColor = (theme: ThemeTokens, variant: ComponentVariant): string => {
  switch (variant) {
    case 'primary':
      return theme.colors.brand[600];
    case 'secondary':
      return theme.colors.neutral[900];
    case 'success':
      return theme.colors.semantic.success;
    case 'warning':
      return theme.colors.semantic.warning;
    case 'danger':
      return theme.colors.semantic.error;
    case 'info':
      return theme.colors.semantic.info;
    case 'light':
      return theme.colors.neutral[200];
    case 'dark':
      return theme.colors.neutral[700];
    default:
      return theme.colors.neutral[200];
  }
};

/**
 * Gets footer padding based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Footer size
 * @returns {string} Padding value
 */
const getFooterPadding = (theme: ThemeTokens, size: ComponentSize): string => {
  switch (size) {
    case 'xs':
      return `${theme.spacing.md} ${theme.spacing.lg}`;
    case 'sm':
      return `${theme.spacing.lg} ${theme.spacing.xl}`;
    case 'md':
      return `${theme.spacing.xl} ${theme.spacing['2xl']}`;
    case 'lg':
      return `${theme.spacing['2xl'] ${theme.spacing['3xl']}`;
    case 'xl':
      return `${theme.spacing['3xl'] ${theme.spacing['4xl']}`;
    default:
      return `${theme.spacing.xl} ${theme.spacing['2xl']}`;
  }
};

/**
 * Gets footer section margin based on size
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentSize} size - Section size
 * @returns {string} Margin value
 */
const getFooterSectionMargin = (theme: ThemeTokens, size: ComponentSize): string => {
  switch (size) {
    case 'xs':
      return `${theme.spacing.lg} 0`;
    case 'sm':
      return `${theme.spacing.xl} 0`;
    case 'md':
      return `${theme.spacing['2xl']} 0`;
    case 'lg':
      return `${theme.spacing['3xl']} 0`;
    case 'xl':
      return `${theme.spacing['4xl']} 0`;
    default:
      return `${theme.spacing['2xl']} 0`;
  }
};
